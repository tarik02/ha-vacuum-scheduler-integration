from __future__ import annotations

import asyncio
import json
from collections.abc import Callable
from copy import deepcopy
from datetime import datetime, time, timedelta
from typing import Any

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, State, callback
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    BAD_STATES,
    BUSY_STATES,
    CONF_ENABLED,
    CONF_MISSED_RUN_GRACE_MINUTES,
    CONF_MOP_AFTER_VACUUM_STRATEGY,
    CONF_ROOMS,
    CONF_SCHEDULE,
    CONF_VACUUM_ENTITY,
    CONF_VALETUDO_ROBOT_ID,
    DOCKED_STATES,
    DOMAIN,
    SERVICE_CLEAN_DUE_ROOMS,
)
from .model import (
    build_active_run,
    build_run_tasks,
    build_task_payload,
    count_room_success_tasks,
    due_room_ids,
    next_schedule_after,
    normalize_options,
    normalize_room_patch,
    normalize_schedule,
    parse_datetime,
    room_is_fully_completed,
    room_due_date,
)

Listener = Callable[[], None]
READY_STATES = DOCKED_STATES | {"idle"}
RUN_RECONCILE_INTERVAL = 15
TASK_READY_GRACE = timedelta(seconds=15)
NEXT_TASK_START_DELAY = timedelta(seconds=5)


class VacuumScheduler:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.options = normalize_options(dict(entry.options))
        self.store = Store(hass, 1, f"{DOMAIN}.{entry.entry_id}")
        self.active_run: dict[str, Any] | None = None
        self.last_error: str | None = None
        self.last_skip_reason: str | None = None
        self.last_started: str | None = None
        self.last_schedule_run: str | None = None
        self.next_scheduled: str | None = None
        self.last_dry_run: dict[str, Any] | None = None
        self._listeners: list[Listener] = []
        self._unsub: list[Callable[[], None]] = []
        self._run_lock = asyncio.Lock()
        self._valetudo_robot_id: str | None = None

    @property
    def vacuum_entity(self) -> str:
        return self.entry.data[CONF_VACUUM_ENTITY]

    @property
    def valetudo_robot_id(self) -> str | None:
        value = self.entry.data.get(CONF_VALETUDO_ROBOT_ID)
        return str(value) if isinstance(value, str) and value else None

    async def async_start(self) -> None:
        stored = await self.store.async_load()
        if isinstance(stored, dict):
            self.active_run = self._normalize_active_run(stored.get("active_run"))
            self.last_error = stored.get("last_error")
            self.last_skip_reason = stored.get("last_skip_reason")
            self.last_started = stored.get("last_started")
            self.last_schedule_run = stored.get("last_schedule_run")
            self.next_scheduled = stored.get("next_scheduled")
            self.last_dry_run = stored.get("last_dry_run")

        self._refresh_valetudo_binding()
        await self._ensure_next_scheduled(dt_util.now())

        self._unsub.append(
            async_track_time_interval(self.hass, self._handle_minute, interval_seconds(60))
        )
        self._unsub.append(
            async_track_time_interval(
                self.hass,
                self._handle_run_reconcile_interval,
                interval_seconds(RUN_RECONCILE_INTERVAL),
            )
        )

        self._unsub.append(
            async_track_state_change_event(
                self.hass,
                [self.vacuum_entity],
                self._handle_vacuum_state_change,
            )
        )

        self.hass.async_create_task(self.async_maybe_run(dt_util.now()))
        self.hass.async_create_task(self._reconcile_active_run("startup"))

    async def async_stop(self) -> None:
        for unsub in self._unsub:
            unsub()
        self._unsub.clear()
        await self._save_runtime()

    def add_listener(self, listener: Listener) -> None:
        self._listeners.append(listener)

    def _notify(self) -> None:
        for listener in self._listeners:
            listener()

    async def _save_options(self) -> None:
        self.hass.config_entries.async_update_entry(self.entry, options=deepcopy(self.options))
        self._notify()

    async def _save_runtime(self) -> None:
        await self.store.async_save(
            {
                "active_run": self.active_run,
                "last_error": self.last_error,
                "last_skip_reason": self.last_skip_reason,
                "last_started": self.last_started,
                "last_schedule_run": self.last_schedule_run,
                "next_scheduled": self.next_scheduled,
                "last_dry_run": self.last_dry_run,
            }
        )
        self._notify()

    async def _handle_minute(self, now: datetime) -> None:
        await self.async_maybe_run(now)

    async def _handle_run_reconcile_interval(self, now: datetime) -> None:
        del now
        await self._reconcile_active_run("interval")

    async def async_maybe_run(self, now: datetime | None = None) -> None:
        now = dt_util.as_local(now or dt_util.now())
        if not self.options.get(CONF_ENABLED, False):
            return
        today = now.date().isoformat()
        if today in self.options.get("dismissed_dates", []):
            await self._advance_next_schedule(
                datetime.combine(now.date(), time.max, tzinfo=now.tzinfo)
            )
            return

        due_at = await self._ensure_next_scheduled(now)
        if due_at is None or now < due_at:
            return

        due_key = due_at.isoformat()
        if self.last_schedule_run == due_key:
            await self._advance_next_schedule(due_at)
            return

        grace_period = timedelta(
            minutes=int(self.options[CONF_MISSED_RUN_GRACE_MINUTES])
        )
        if now > due_at + grace_period:
            self.last_schedule_run = due_key
            await self._advance_next_schedule(due_at, skip_reason="missed_schedule_expired")
            return

        room_ids = due_room_ids(self.options, now)
        result = await self.async_clean_rooms(room_ids, source="schedule")
        if result.get("started") or result.get("reason") == "no_due_rooms":
            self.last_schedule_run = due_key
            await self._advance_next_schedule(due_at)

    async def async_clean_due_rooms(
        self, *, dry_run: bool = False, source: str = SERVICE_CLEAN_DUE_ROOMS
    ) -> dict[str, Any]:
        room_ids = due_room_ids(self.options, dt_util.now())
        return await self.async_clean_rooms(room_ids, dry_run=dry_run, source=source)

    async def async_clean_rooms(
        self, room_ids: list[str] | tuple[str, ...], *, dry_run: bool = False, source: str = "manual"
    ) -> dict[str, Any]:
        self._refresh_valetudo_binding()

        normalized_ids = [str(room_id) for room_id in room_ids]
        rooms = []
        for room_id in normalized_ids:
            room = self.options[CONF_ROOMS].get(room_id)
            if room is None:
                continue
            rooms.append({**room, "id": room_id})
        if not rooms:
            return await self._skip("no_due_rooms")

        if self._valetudo_robot_id is None:
            return await self._skip("valetudo_unavailable")

        state = self._runtime_vacuum_state()
        vacuum_state = state.state if state else "unavailable"
        if vacuum_state in BAD_STATES:
            return await self._skip(f"vacuum_{vacuum_state}")
        if vacuum_state in BUSY_STATES or self._has_live_run():
            return await self._skip(f"vacuum_busy_{vacuum_state}")

        tasks = build_run_tasks(
            rooms,
            str(self.options.get(CONF_MOP_AFTER_VACUUM_STRATEGY, "per_room")),
        )
        if dry_run:
            self.last_dry_run = {
                "room_ids": normalized_ids,
                "source": source,
                "tasks": deepcopy(tasks),
            }
            self.last_skip_reason = None
            await self._save_runtime()
            return {"started": False, "dry_run": True, "tasks": tasks}

        started = dt_util.now().isoformat()
        self.active_run = build_active_run(
            tasks,
            source=source,
            requested_room_ids=normalized_ids,
            started=started,
        )
        self.active_run["last_state"] = vacuum_state
        self.active_run["next_task_not_before"] = None
        self.last_started = started
        self.last_error = None
        self.last_skip_reason = None
        await self._save_runtime()
        await self._reconcile_active_run("run_created")
        return {"started": True, "rooms": normalized_ids, "tasks": tasks}

    def _has_live_run(self) -> bool:
        return self.active_run is not None and str(self.active_run.get("status")) not in {
            "completed",
            "cancelled",
        }

    def _timeline_items(self) -> list[dict[str, Any]]:
        if self.active_run is None:
            return []
        items = self.active_run.get("timeline_items")
        if not isinstance(items, list):
            return []
        return [item for item in items if isinstance(item, dict)]

    def _find_timeline_item(self, task_id: str) -> dict[str, Any] | None:
        for item in self._timeline_items():
            if str(item.get("task_id")) == task_id:
                return item
        return None

    def _current_task(self) -> dict[str, Any] | None:
        if self.active_run is None:
            return None
        current_task_id = self.active_run.get("current_task_id")
        if not isinstance(current_task_id, str) or not current_task_id:
            return None
        return self._find_timeline_item(current_task_id)

    def _pending_tasks(self) -> list[dict[str, Any]]:
        return [
            item
            for item in self._timeline_items()
            if item.get("status") == "pending"
        ]

    def _mop_attachment_state(self) -> str | None:
        state = self._related_state(
            self._runtime_vacuum_entity(),
            "binary_sensor",
            "mop_attachment",
        )
        return state.state if state is not None else None

    async def _skip(self, reason: str) -> dict[str, Any]:
        self.last_skip_reason = reason
        await self._save_runtime()
        return {"started": False, "reason": reason}

    async def _ensure_next_scheduled(self, now: datetime) -> datetime | None:
        if self.next_scheduled:
            scheduled = parse_datetime(self.next_scheduled)
            if scheduled is not None:
                return dt_util.as_local(scheduled)

        scheduled = next_schedule_after(self.options, dt_util.as_local(now - timedelta(minutes=1)))
        self.next_scheduled = scheduled.isoformat() if scheduled else None
        await self._save_runtime()
        return scheduled

    async def _advance_next_schedule(
        self, after: datetime, *, skip_reason: str | None = None
    ) -> None:
        scheduled = next_schedule_after(self.options, dt_util.as_local(after))
        self.next_scheduled = scheduled.isoformat() if scheduled else None
        if skip_reason is not None:
            self.last_skip_reason = skip_reason
        await self._save_runtime()

    async def async_dismiss_today(self) -> None:
        today = dt_util.now().date().isoformat()
        dismissed = list(self.options.get("dismissed_dates", []))
        if today not in dismissed:
            dismissed.append(today)
        self.options["dismissed_dates"] = dismissed[-30:]
        await self._save_options()

    async def async_mark_rooms_clean(self, room_ids: list[str] | tuple[str, ...]) -> None:
        cleaned = dt_util.now().isoformat()
        for room_id in room_ids:
            room = self.options[CONF_ROOMS].get(str(room_id))
            if room:
                room["last_cleaned"] = cleaned
                room["skipped_date"] = None
        await self._save_options()

    async def async_skip_rooms_today(self, room_ids: list[str] | tuple[str, ...]) -> None:
        skipped_date = dt_util.now().date().isoformat()
        for room_id in room_ids:
            room = self.options[CONF_ROOMS].get(str(room_id))
            if room:
                room["skipped_date"] = (
                    None if room.get("skipped_date") == skipped_date else skipped_date
                )
        await self._save_options()

    async def async_update_room(self, room_id: str, data: dict[str, Any]) -> None:
        room = self.options[CONF_ROOMS].get(str(room_id))
        if room is None:
            raise ValueError(f"Unknown room_id: {room_id}")
        room.update(normalize_room_patch(data))
        await self._save_options()

    async def async_debug_apply_room_config(self, room_id: str) -> dict[str, Any]:
        self._refresh_valetudo_binding()

        room = self.options[CONF_ROOMS].get(str(room_id))
        if room is None:
            raise ValueError(f"Unknown room_id: {room_id}")

        if self._valetudo_robot_id is None:
            return {
                "applied": False,
                "reason": "valetudo_unavailable",
                "vacuum_snapshot": self._debug_vacuum_snapshot(),
            }

        state = self._runtime_vacuum_state()
        vacuum_state = state.state if state else "unavailable"
        vacuum_snapshot = self._debug_vacuum_snapshot()
        if vacuum_state in BAD_STATES:
            return {
                "applied": False,
                "reason": f"vacuum_{vacuum_state}",
                "vacuum_snapshot": vacuum_snapshot,
            }
        if vacuum_state in BUSY_STATES or self._has_live_run():
            return {
                "applied": False,
                "reason": f"vacuum_busy_{vacuum_state}",
                "vacuum_snapshot": vacuum_snapshot,
            }

        task = {
            "room_id": str(room_id),
            "room_name": room["name"],
            "segment_id": int(room["segment_id"]),
            "repeats": int(room["repeats"]),
            "suction_level": int(room["suction_level"]),
            "water_volume": int(room["water_volume"]),
            "cleaning_mode": str(room["cleaning_mode"]),
        }
        payload = build_task_payload(task)

        applied_properties: list[dict[str, Any]] = []
        failed_properties: list[dict[str, Any]] = []

        await self._debug_try_mqtt_preset(
            "cleaning_mode",
            "OperationModeControlCapability/preset/set",
            str(payload["mode_preset"]),
            applied_properties,
            failed_properties,
        )
        if task["cleaning_mode"] in {"vacuum", "vacuum_mop", "mop_after_vacuum"}:
            await self._debug_try_mqtt_preset(
                "suction_level",
                "FanSpeedControlCapability/preset/set",
                str(payload["fan_preset"]),
                applied_properties,
                failed_properties,
            )
        if task["cleaning_mode"] in {"mop", "vacuum_mop", "mop_after_vacuum"}:
            await self._debug_try_mqtt_preset(
                "water_volume",
                "WaterUsageControlCapability/preset/set",
                str(payload["water_preset"]),
                applied_properties,
                failed_properties,
            )

        self.last_error = None if applied_properties else (
            failed_properties[0]["reason"] if failed_properties else "debug apply failed"
        )
        self.last_skip_reason = None
        await self._save_runtime()
        return {
            "applied": bool(applied_properties),
            "room_id": str(room_id),
            "room_name": room["name"],
            "applied_properties": applied_properties,
            "failed_properties": failed_properties,
            "vacuum_snapshot": self._debug_vacuum_snapshot(),
        }

    async def _debug_try_mqtt_preset(
        self,
        property_name: str,
        topic_suffix: str,
        value: str,
        applied_properties: list[dict[str, Any]],
        failed_properties: list[dict[str, Any]],
    ) -> bool:
        try:
            await self._publish_mqtt(topic_suffix, value)
        except Exception as err:  # noqa: BLE001 - debug path should report exact transport errors.
            failed_properties.append({"key": property_name, "value": value, "reason": str(err)})
            return False

        applied_properties.append({"key": property_name, "value": value})
        return True

    async def async_update_global(self, data: dict[str, Any]) -> None:
        if CONF_ENABLED in data:
            self.options[CONF_ENABLED] = bool(data[CONF_ENABLED])
        if CONF_MISSED_RUN_GRACE_MINUTES in data:
            self.options[CONF_MISSED_RUN_GRACE_MINUTES] = max(
                0, int(data[CONF_MISSED_RUN_GRACE_MINUTES])
            )
        if CONF_MOP_AFTER_VACUUM_STRATEGY in data:
            self.options = normalize_options(
                {
                    **self.options,
                    CONF_MOP_AFTER_VACUUM_STRATEGY: data[CONF_MOP_AFTER_VACUUM_STRATEGY],
                }
            )
        schedule = data.get(CONF_SCHEDULE)
        if isinstance(schedule, list):
            self.options[CONF_SCHEDULE] = normalize_schedule(schedule)
        await self._save_options()
        await self._advance_next_schedule(dt_util.now() - timedelta(minutes=1))

    async def async_skip_task(self, task_id: str) -> dict[str, Any]:
        if not self._has_live_run():
            return {"updated": False, "reason": "no_active_run"}

        item = self._find_timeline_item(task_id)
        if item is None:
            return {"updated": False, "reason": "unknown_task"}
        if item.get("status") != "pending":
            return {"updated": False, "reason": "task_not_pending"}

        item["status"] = "skipped"
        item["skip_reason"] = "manual_skip"
        item["finished_at"] = dt_util.now().isoformat()
        self.last_error = None
        await self._save_runtime()
        await self._reconcile_active_run("task_skipped")
        return {"updated": True}

    async def async_defer_task(self, task_id: str) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            return {"updated": False, "reason": "no_active_run"}

        items = self._timeline_items()
        index = next(
            (idx for idx, item in enumerate(items) if str(item.get("task_id")) == task_id),
            -1,
        )
        if index < 0:
            return {"updated": False, "reason": "unknown_task"}

        item = items[index]
        if item.get("status") != "pending":
            return {"updated": False, "reason": "task_not_pending"}

        items.pop(index)
        item["deferred_count"] = int(item.get("deferred_count", 0)) + 1
        items.append(item)
        self.active_run["timeline_items"] = items
        await self._save_runtime()
        return {"updated": True}

    async def async_pause_active_run(self) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            return {"updated": False, "reason": "no_active_run"}

        if self.active_run.get("status") in {"paused", "pause_requested"}:
            return {"updated": False, "reason": "already_paused"}

        if self._current_task() is None:
            self.active_run["status"] = "paused"
            await self._save_runtime()
            return {"updated": True}

        self.active_run["status"] = "pause_requested"
        await self._save_runtime()
        await self.hass.services.async_call(
            "vacuum",
            "pause",
            {"entity_id": self.vacuum_entity},
            blocking=True,
        )
        return {"updated": True}

    async def async_resume_active_run(self) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            return {"updated": False, "reason": "no_active_run"}

        if self.active_run.get("status") not in {"paused", "pause_requested"}:
            return {"updated": False, "reason": "run_not_paused"}

        if self._current_task() is None:
            self.active_run["status"] = "running"
            await self._save_runtime()
            await self._reconcile_active_run("manual_resume")
            return {"updated": True}

        self.active_run["status"] = "resume_requested"
        await self._save_runtime()
        await self.hass.services.async_call(
            "vacuum",
            "start",
            {"entity_id": self.vacuum_entity},
            blocking=True,
        )
        return {"updated": True}

    async def async_cancel_active_run(self) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            return {"updated": False, "reason": "no_active_run"}

        if self._current_task() is None:
            await self._finish_active_run("cancelled")
            return {"updated": True}

        self.active_run["status"] = "cancel_requested"
        await self._save_runtime()
        await self.hass.services.async_call(
            "vacuum",
            "return_to_base",
            {"entity_id": self.vacuum_entity},
            blocking=True,
        )
        return {"updated": True}

    @callback
    def _handle_vacuum_state_change(self, event: Event) -> None:
        new_state = event.data.get("new_state")
        if new_state is None:
            return
        if self.active_run is not None:
            self.active_run["last_state"] = new_state.state
        self.hass.async_create_task(self._reconcile_active_run(f"state:{new_state.state}"))

    async def _reconcile_active_run(self, trigger: str) -> None:
        del trigger
        if not self._has_live_run():
            return

        async with self._run_lock:
            if not self._has_live_run() or self.active_run is None:
                return

            self._refresh_valetudo_binding()
            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            self.active_run["last_state"] = vacuum_state
            run_status = str(self.active_run.get("status", "running"))
            current_task = self._current_task()

            if run_status == "cancel_requested":
                if current_task is None and vacuum_state in READY_STATES:
                    await self._finish_active_run("cancelled")
                    return
                if current_task is not None and vacuum_state in READY_STATES and self._task_looks_finished(current_task):
                    await self._finish_active_run("cancelled")
                    return
                await self._save_runtime()
                return

            if current_task is not None:
                if vacuum_state in BUSY_STATES:
                    if not current_task.get("has_seen_busy"):
                        current_task["has_seen_busy"] = True
                        if run_status == "pause_requested" and vacuum_state == "paused":
                            self.active_run["status"] = "paused"
                        elif run_status == "resume_requested" and vacuum_state == "cleaning":
                            self.active_run["status"] = "running"
                        self.last_error = None
                        await self._save_runtime()
                    elif run_status == "pause_requested" and vacuum_state == "paused":
                        self.active_run["status"] = "paused"
                        await self._save_runtime()
                    return

                if run_status in {"paused", "pause_requested"}:
                    if vacuum_state == "paused":
                        self.active_run["status"] = "paused"
                        await self._save_runtime()
                    return

                if vacuum_state == "error":
                    self.last_error = (
                        f"Vacuum reported an error during {current_task['room_name']}. "
                        "Waiting for it to recover."
                    )
                    await self._save_runtime()
                    return

                if vacuum_state in BAD_STATES:
                    self.last_error = f"Vacuum state is {vacuum_state} during active run."
                    await self._save_runtime()
                    return

                if vacuum_state in READY_STATES and self._task_looks_finished(current_task):
                    await self._finish_current_task()
                    current_task = None

            if self.active_run is None:
                return

            if not self._pending_tasks() and self._current_task() is None:
                await self._finish_active_run("completed")
                return

            if self.active_run.get("status") in {"paused", "pause_requested"}:
                await self._save_runtime()
                return

            if vacuum_state == "error":
                self.last_error = "Vacuum is in error state. Waiting until it recovers."
                await self._save_runtime()
                return

            if vacuum_state in BAD_STATES:
                self.last_error = f"Vacuum state is {vacuum_state}. Waiting for a usable state."
                await self._save_runtime()
                return

            if vacuum_state in READY_STATES:
                next_task_not_before = parse_datetime(
                    self.active_run.get("next_task_not_before")
                )
                if next_task_not_before is not None and dt_util.now() < dt_util.as_local(next_task_not_before):
                    await self._save_runtime()
                    return
                self.active_run["status"] = "running"
                await self._start_next_task()

    def _task_looks_finished(self, task: dict[str, Any]) -> bool:
        if task.get("has_seen_busy"):
            return True
        started_at = parse_datetime(task.get("started_at"))
        if started_at is None:
            return False
        return dt_util.now() - dt_util.as_local(started_at) >= TASK_READY_GRACE

    async def _start_next_task(self) -> None:
        if self.active_run is None:
            return
        pending_tasks = self._pending_tasks()
        if not pending_tasks:
            await self._finish_active_run("completed")
            return

        if self._valetudo_robot_id is None:
            self.last_error = "Valetudo MQTT robot is unavailable."
            await self._save_runtime()
            return

        task = pending_tasks[0]
        if str(task["cleaning_mode"]) in {"mop", "vacuum_mop"} and self._mop_attachment_state() != "on":
            self.active_run["status"] = "paused"
            self.active_run["current_task_id"] = None
            self.last_error = "Mop pads are not attached."
            await self._notify_user(
                "Vacuum Scheduler paused",
                f"Cannot start {task['title']}: mop pads are not attached. Attach mop pads and resume the run.",
            )
            await self._save_runtime()
            return

        payload = build_task_payload(task)
        started_at = dt_util.now().isoformat()
        task.update(
            {
                "started_at": started_at,
                "has_seen_busy": False,
                "payload": payload,
                "status": "running",
            }
        )
        self.active_run["current_task_id"] = str(task["task_id"])
        self.active_run["next_task_not_before"] = None
        self.last_started = started_at
        self.last_error = None
        await self._save_runtime()

        try:
            await self._apply_task_configuration(task, payload)
            await asyncio.sleep(1)
            await self._publish_mqtt(
                "MapSegmentationCapability/clean/set",
                {
                    "action": "start_segment_action",
                    "segment_ids": payload["segment_ids"],
                    "iterations": payload["iterations"],
                    "customOrder": True,
                },
            )
        except Exception as err:  # noqa: BLE001 - expose transport failures to card state.
            self.last_error = str(err)
            self.last_skip_reason = "mqtt_publish_failed"
            if self.active_run is not None:
                task["status"] = "pending"
                task["started_at"] = None
                task["has_seen_busy"] = False
                task["payload"] = payload
                self.active_run["current_task_id"] = None
            await self._save_runtime()
            return

        await self._save_runtime()

    async def _apply_task_configuration(self, task: dict[str, Any], payload: dict[str, Any]) -> None:
        cleaning_mode = str(task["cleaning_mode"])
        await self._publish_mqtt(
            "OperationModeControlCapability/preset/set",
            str(payload["mode_preset"]),
        )
        if cleaning_mode in {"vacuum", "vacuum_mop", "mop_after_vacuum"}:
            await self._publish_mqtt(
                "FanSpeedControlCapability/preset/set",
                str(payload["fan_preset"]),
            )
        if cleaning_mode in {"mop", "vacuum_mop", "mop_after_vacuum"}:
            await self._publish_mqtt(
                "WaterUsageControlCapability/preset/set",
                str(payload["water_preset"]),
            )

    async def _finish_current_task(self) -> None:
        if self.active_run is None:
            return

        current_task = self._current_task()
        if current_task is None:
            return

        current_task["status"] = "done"
        current_task["finished_at"] = dt_util.now().isoformat()
        self.active_run["current_task_id"] = None
        self.active_run["next_task_not_before"] = (
            dt_util.now() + NEXT_TASK_START_DELAY
        ).isoformat()
        self.last_error = None

        room_id = str(current_task["room_id"])
        if room_is_fully_completed(self._timeline_items(), room_id):
            completed_room_ids = list(self.active_run.get("completed_room_ids", []))
            if room_id not in completed_room_ids:
                completed_room_ids.append(room_id)
                self.active_run["completed_room_ids"] = completed_room_ids
                await self.async_mark_rooms_clean([room_id])

        await self._save_runtime()

    async def _notify_user(self, title: str, message: str) -> None:
        await self.hass.services.async_call(
            "persistent_notification",
            "create",
            {
                "title": title,
                "message": message,
                "notification_id": f"{DOMAIN}_active_run",
            },
            blocking=True,
        )

    async def _finish_active_run(self, status: str) -> None:
        if self.active_run is None:
            return
        current_task = self._current_task()
        if status == "cancelled":
            if current_task is not None:
                current_task["status"] = "cancelled"
                current_task["finished_at"] = dt_util.now().isoformat()
            for item in self._pending_tasks():
                item["status"] = "cancelled"
                item["finished_at"] = dt_util.now().isoformat()
        self.active_run["status"] = status
        self.active_run["finished_at"] = dt_util.now().isoformat()
        self.active_run["current_task_id"] = None
        self.last_error = None
        await self._save_runtime()

    def _normalize_active_run(self, value: Any) -> dict[str, Any] | None:
        if not isinstance(value, dict):
            return None
        timeline_items = value.get("timeline_items")
        if not isinstance(timeline_items, list):
            return None
        return {
            "source": str(value.get("source", "manual")),
            "started": value.get("started"),
            "status": str(value.get("status", "running")),
            "requested_room_ids": [
                str(room_id) for room_id in value.get("requested_room_ids", [])
            ],
            "timeline_items": [
                task for task in timeline_items if isinstance(task, dict)
            ],
            "current_task_id": (
                str(value["current_task_id"])
                if isinstance(value.get("current_task_id"), str)
                else None
            ),
            "completed_room_ids": [
                str(room_id) for room_id in value.get("completed_room_ids", [])
            ],
            "last_state": value.get("last_state"),
            "finished_at": value.get("finished_at"),
            "next_task_not_before": value.get("next_task_not_before"),
        }

    def _refresh_valetudo_binding(self) -> None:
        self._valetudo_robot_id = self.valetudo_robot_id

    def _runtime_vacuum_entity(self) -> str:
        return self.vacuum_entity

    def _runtime_vacuum_state(self) -> State | None:
        return self.hass.states.get(self._runtime_vacuum_entity())

    def _related_entity_id(self, vacuum_entity_id: str, domain: str, suffix: str) -> str:
        slug = vacuum_entity_id.split(".", 1)[1]
        return f"{domain}.{slug}_{suffix}"

    def _related_state(self, vacuum_entity_id: str, domain: str, suffix: str) -> State | None:
        return self.hass.states.get(self._related_entity_id(vacuum_entity_id, domain, suffix))

    async def _publish_mqtt(self, topic_suffix: str, payload: str | dict[str, Any]) -> None:
        if self._valetudo_robot_id is None:
            raise RuntimeError("Valetudo MQTT robot is unavailable.")

        rendered_payload = payload if isinstance(payload, str) else json.dumps(payload)
        await self.hass.services.async_call(
            "mqtt",
            "publish",
            {
                "topic": f"valetudo/{self._valetudo_robot_id}/{topic_suffix}",
                "payload": rendered_payload,
            },
            blocking=True,
        )

    def _debug_vacuum_snapshot(self) -> dict[str, Any]:
        state = self._runtime_vacuum_state()
        if state is None:
            return {}

        vacuum_entity_id = self._runtime_vacuum_entity()
        snapshot: dict[str, Any] = {"state": state.state}
        related_values = {
            "mode": self._related_state(vacuum_entity_id, "select", "mode"),
            "fan": self._related_state(vacuum_entity_id, "select", "fan"),
            "water": self._related_state(vacuum_entity_id, "select", "water"),
            "mop_attachment": self._related_state(vacuum_entity_id, "binary_sensor", "mop_attachment"),
            "status_flag": self._related_state(vacuum_entity_id, "sensor", "status_flag"),
            "dock_status": self._related_state(vacuum_entity_id, "sensor", "dock_status"),
            "battery_level": self._related_state(vacuum_entity_id, "sensor", "battery_level"),
            "error": self._related_state(vacuum_entity_id, "sensor", "error"),
        }
        for key, related_state in related_values.items():
            if related_state is not None:
                snapshot[key] = related_state.state
        return snapshot

    def serialize_state(self) -> dict[str, Any]:
        today = dt_util.now().date()
        rooms = []
        due_ids = set(due_room_ids(self.options, dt_util.now()))
        for room_id, room in sorted(self.options[CONF_ROOMS].items(), key=lambda item: int(item[0])):
            next_clean = room_due_date(room, today).isoformat()
            rooms.append({**room, "id": room_id, "due": room_id in due_ids, "next_clean": next_clean})
        return {
            "scheduler_id": self.entry.entry_id,
            "scheduler_name": self.entry.title,
            "enabled": self.options.get(CONF_ENABLED, False),
            "schedule": self.options[CONF_SCHEDULE],
            "missed_run_grace_minutes": self.options[CONF_MISSED_RUN_GRACE_MINUTES],
            "mop_after_vacuum_strategy": self.options[CONF_MOP_AFTER_VACUUM_STRATEGY],
            "next_scheduled": self.next_scheduled,
            "last_schedule_run": self.last_schedule_run,
            "rooms": rooms,
            "due_room_ids": sorted(due_ids, key=int),
            "active_run": self.active_run,
            "last_error": self.last_error,
            "last_skip_reason": self.last_skip_reason,
            "last_dry_run": self.last_dry_run,
            "vacuum_entity": self.vacuum_entity,
            "vacuum_status": self._debug_vacuum_snapshot(),
        }


def interval_seconds(seconds: int):
    return timedelta(seconds=seconds)
