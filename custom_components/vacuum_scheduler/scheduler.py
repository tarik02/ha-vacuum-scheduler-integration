from __future__ import annotations

import asyncio
import json
from collections.abc import Callable
from copy import deepcopy
from datetime import datetime, time, timedelta
from typing import Any
from uuid import uuid4

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, State, callback
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from .const import (
    BAD_STATES,
    BUSY_STATES,
    CONF_ENABLED,
    CONF_FAVORITES,
    CONF_MISSED_RUN_GRACE_MINUTES,
    CONF_MOP_AFTER_VACUUM_STRATEGY,
    CONF_ROOM_ORDER,
    CONF_ROOMS,
    CONF_SCHEDULE,
    CONF_VACUUM_ENTITY,
    CONF_VALETUDO_ROBOT_ID,
    DOCKED_STATES,
    DOMAIN,
)
from .model import (
    build_step_payload,
    compile_plan_steps,
    default_room_config,
    due_room_ids,
    next_schedule_after,
    normalize_options,
    normalize_room_order,
    normalize_room_patch,
    normalize_schedule,
    parse_datetime,
    room_is_fully_completed,
    room_due_date,
    validate_plan_steps,
)

Listener = Callable[[], None]
READY_STATES = DOCKED_STATES | {"idle"}
RUN_RECONCILE_INTERVAL = 15
STEP_READY_GRACE = timedelta(seconds=15)
NEXT_STEP_START_DELAY = timedelta(seconds=5)
RESUMABLE_VACUUM_STATES = {"paused", "error", "errored"}


class VacuumScheduler:
    def __init__(self, hass: HomeAssistant, entry: ConfigEntry) -> None:
        self.hass = hass
        self.entry = entry
        self.options = normalize_options(dict(entry.options))
        self.store = Store(
            hass,
            1,
            f"{DOMAIN}.{entry.entry_id}",
            minor_version=2,
        )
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
        self._map_segments_entity: str | None = None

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
        self._map_segments_entity = self._find_map_segments_entity()
        if self._map_segments_entity is not None:
            await self._sync_rooms_from_map_segments(
                self.hass.states.get(self._map_segments_entity)
            )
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
        if self._map_segments_entity is not None:
            self._unsub.append(
                async_track_state_change_event(
                    self.hass,
                    [self._map_segments_entity],
                    self._handle_map_segments_change,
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
        result = await self.async_clean_rooms(room_ids, source="scheduled")
        if result.get("started") or result.get("reason") == "no_due_rooms":
            self.last_schedule_run = due_key
            await self._advance_next_schedule(due_at)

    async def async_clean_due_rooms(
        self, *, dry_run: bool = False, source: str = "due"
    ) -> dict[str, Any]:
        room_ids = due_room_ids(self.options, dt_util.now())
        return await self.async_clean_rooms(room_ids, dry_run=dry_run, source=source)

    async def async_clean_rooms(
        self,
        room_ids: list[str] | tuple[str, ...],
        *,
        dry_run: bool = False,
        source: str = "custom",
    ) -> dict[str, Any]:
        if source not in {"scheduled", "due", "custom"}:
            raise ValueError("Plan source must be scheduled, due, or custom")
        steps = await self.async_preview_plan(room_ids)
        if not steps:
            return await self._skip("no_due_rooms")
        if dry_run:
            self.last_dry_run = {
                "room_ids": list(dict.fromkeys(str(room_id) for room_id in room_ids)),
                "source": source,
                "steps": deepcopy(steps),
            }
            self.last_skip_reason = None
            await self._save_runtime()
            return {"started": False, "dry_run": True, "steps": steps}

        return await self.async_start_plan(source, steps)

    async def async_preview_plan(
        self, room_ids: list[str] | tuple[str, ...]
    ) -> list[dict[str, Any]]:
        return compile_plan_steps(self.options, room_ids)

    async def async_start_plan(
        self, source: str, steps: list[dict[str, Any]] | tuple[dict[str, Any], ...]
    ) -> dict[str, Any]:
        if source not in {"scheduled", "due", "custom"}:
            raise ValueError("Plan source must be scheduled, due, or custom")
        normalized_steps = validate_plan_steps(steps, self.options[CONF_ROOMS])
        if not normalized_steps:
            raise ValueError("A plan must contain at least one step")

        self._refresh_valetudo_binding()
        if self._valetudo_robot_id is None:
            return await self._skip("valetudo_unavailable")

        state = self._runtime_vacuum_state()
        vacuum_state = state.state if state else "unavailable"
        if vacuum_state in BAD_STATES:
            return await self._skip(f"vacuum_{vacuum_state}")
        if vacuum_state in BUSY_STATES:
            return await self._skip(f"vacuum_busy_{vacuum_state}")

        async with self._run_lock:
            if self._has_live_run():
                return await self._skip(f"vacuum_busy_{vacuum_state}")

            started_at = dt_util.now().isoformat()
            self.active_run = {
                "run_id": str(uuid4()),
                "source": source,
                "started_at": started_at,
                "status": "running",
                "current_step_id": None,
                "steps": [self._build_run_step(step) for step in normalized_steps],
                "last_state": vacuum_state,
                "next_step_not_before": None,
            }
            self.last_started = started_at
            self.last_error = None
            self.last_skip_reason = None
            await self._save_runtime()

        await self._reconcile_active_run("run_created")
        return {"started": True}

    def _build_run_step(self, step: dict[str, Any]) -> dict[str, Any]:
        room = self.options[CONF_ROOMS][str(step["room_id"])]
        return {
            "step_id": str(uuid4()),
            "room_id": str(step["room_id"]),
            "room_name": str(room["name"]),
            "segment_id": int(room["segment_id"]),
            "kind": str(step["kind"]),
            **(
                {
                    "iterations": int(step["iterations"]),
                    "suction_level": int(step["suction_level"]),
                }
                if step["kind"] == "vacuum"
                else {"water_volume": int(step["water_volume"])}
            ),
            "status": "pending",
            "started_at": None,
            "finished_at": None,
        }

    def _has_live_run(self) -> bool:
        return self.active_run is not None and str(self.active_run.get("status")) not in {
            "completed",
            "cancelled",
        }

    def _steps(self) -> list[dict[str, Any]]:
        if self.active_run is None:
            return []
        steps = self.active_run.get("steps")
        if not isinstance(steps, list):
            return []
        return [step for step in steps if isinstance(step, dict)]

    def _find_step(self, step_id: str) -> dict[str, Any] | None:
        for step in self._steps():
            if str(step.get("step_id")) == step_id:
                return step
        return None

    def _current_step(self) -> dict[str, Any] | None:
        if self.active_run is None:
            return None
        current_step_id = self.active_run.get("current_step_id")
        if not isinstance(current_step_id, str) or not current_step_id:
            return None
        return self._find_step(current_step_id)

    def _pending_steps(self) -> list[dict[str, Any]]:
        return [
            step for step in self._steps() if step.get("status") == "pending"
        ]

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
        now = dt_util.now()
        today = now.date().isoformat()
        dismissed = list(self.options.get("dismissed_dates", []))
        if today not in dismissed:
            dismissed.append(today)
        self.options["dismissed_dates"] = dismissed[-30:]
        await self._save_options()
        await self._advance_next_schedule(
            datetime.combine(now.date(), time.max, tzinfo=now.tzinfo),
            skip_reason="Schedule skipped for today.",
        )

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

        plan_step = compile_plan_steps(self.options, [str(room_id)])[0]
        step = {
            **plan_step,
            "room_name": room["name"],
            "segment_id": int(room["segment_id"]),
        }
        payload = build_step_payload(step)

        applied_properties: list[dict[str, Any]] = []
        failed_properties: list[dict[str, Any]] = []

        await self._debug_try_mqtt_preset(
            "cleaning_mode",
            "OperationModeControlCapability/preset/set",
            str(payload["mode_preset"]),
            applied_properties,
            failed_properties,
        )
        if step["kind"] == "vacuum":
            await self._debug_try_mqtt_preset(
                "suction_level",
                "FanSpeedControlCapability/preset/set",
                str(payload["fan_preset"]),
                applied_properties,
                failed_properties,
            )
        else:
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
        except (HomeAssistantError, RuntimeError) as err:
            failed_properties.append({"key": property_name, "value": value, "reason": str(err)})
            return False

        applied_properties.append({"key": property_name, "value": value})
        return True

    async def async_update_global(self, data: dict[str, Any]) -> None:
        if "save_favorite" in data or "delete_favorite" in data:
            if len(data) != 1:
                raise ValueError("Update one favorite at a time")
            favorites = self.options[CONF_FAVORITES]
            if "save_favorite" in data:
                favorite = data["save_favorite"]
                if not isinstance(favorite, dict):
                    raise ValueError("Invalid favorite")
                name = favorite.get("name")
                steps = favorite.get("steps")
                if not isinstance(name, str) or not 1 <= len(name.strip()) <= 60:
                    raise ValueError("Invalid favorite name")
                name = name.strip()
                index = len(favorites)
                if "previous" in favorite:
                    # An edit must still match the plan opened on this device.
                    try:
                        index = favorites.index(favorite["previous"])
                    except ValueError as err:
                        raise ValueError("Favorite changed. Reopen it to edit.") from err
                if any(
                    pos != index and item["name"].casefold() == name.casefold()
                    for pos, item in enumerate(favorites)
                ):
                    raise ValueError("Favorite already exists")
                if not isinstance(steps, list) or not steps:
                    raise ValueError("A favorite needs at least one step")
                saved = {
                    "name": name,
                    "steps": validate_plan_steps(steps, self.options[CONF_ROOMS]),
                }
                if index == len(favorites):
                    favorites.append(saved)
                else:
                    favorites[index] = saved
            else:
                name = data["delete_favorite"]
                if not isinstance(name, str) or not name.strip():
                    raise ValueError("Invalid favorite name")
                self.options[CONF_FAVORITES] = [
                    item for item in favorites if item["name"] != name
                ]
            await self._save_options()
            return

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
        if CONF_ROOM_ORDER in data:
            self.options[CONF_ROOM_ORDER] = normalize_room_order(
                data[CONF_ROOM_ORDER], self.options[CONF_ROOMS]
            )
        schedule = data.get(CONF_SCHEDULE)
        if isinstance(schedule, list):
            self.options[CONF_SCHEDULE] = normalize_schedule(schedule)
        await self._save_options()
        await self._advance_next_schedule(dt_util.now() - timedelta(minutes=1))

    def _require_active_run(self, run_id: str) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            raise ValueError("No active run")
        if self.active_run.get("run_id") != run_id:
            raise ValueError("Active run does not match run_id")
        return self.active_run

    def _step_as_plan_input(self, step: dict[str, Any]) -> dict[str, Any]:
        if step["kind"] == "vacuum":
            return {
                "room_id": str(step["room_id"]),
                "kind": "vacuum",
                "iterations": int(step["iterations"]),
                "suction_level": int(step["suction_level"]),
            }
        return {
            "room_id": str(step["room_id"]),
            "kind": "mop",
            "water_volume": int(step["water_volume"]),
        }

    async def async_append_steps(
        self, run_id: str, steps: list[dict[str, Any]]
    ) -> None:
        normalized_steps = validate_plan_steps(steps, self.options[CONF_ROOMS])
        if not normalized_steps:
            raise ValueError("At least one step is required")

        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            if active_run["status"] == "cancel_requested":
                raise ValueError("Cannot append steps while cancellation is pending")
            validate_plan_steps(
                [self._step_as_plan_input(step) for step in self._steps()]
                + normalized_steps,
                self.options[CONF_ROOMS],
            )
            active_run["steps"].extend(
                self._build_run_step(step) for step in normalized_steps
            )
            await self._save_runtime()

        await self._reconcile_active_run("steps_appended")

    async def async_reorder_pending_steps(
        self, run_id: str, step_ids: list[str]
    ) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            pending_steps = self._pending_steps()
            pending_ids = [str(step["step_id"]) for step in pending_steps]
            if len(step_ids) != len(set(step_ids)) or set(step_ids) != set(pending_ids):
                raise ValueError("step_ids must contain exactly the current pending steps")

            reordered = iter(
                {str(step["step_id"]): step for step in pending_steps}[step_id]
                for step_id in step_ids
            )
            active_run["steps"] = [
                next(reordered) if step.get("status") == "pending" else step
                for step in self._steps()
            ]
            await self._save_runtime()

    async def async_remove_pending_step(self, run_id: str, step_id: str) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            step = self._find_step(step_id)
            if step is None:
                raise ValueError("Unknown step_id")
            if step.get("status") != "pending":
                raise ValueError("Only pending steps can be removed")
            active_run["steps"] = [
                candidate
                for candidate in self._steps()
                if candidate.get("step_id") != step_id
            ]
            if room_is_fully_completed(
                self._steps(), str(step["room_id"])
            ):
                await self.async_mark_rooms_clean([str(step["room_id"])])
            await self._save_runtime()

        await self._reconcile_active_run("step_removed")

    async def async_finish_current_step(
        self, run_id: str, step_id: str, status: str
    ) -> None:
        if status not in {"done", "skipped"}:
            raise ValueError("Current step status must be done or skipped")

        async with self._run_lock:
            self._require_active_run(run_id)
            current_step = self._current_step()
            if current_step is None or str(current_step["step_id"]) != step_id:
                raise ValueError("The active cleaning step changed")

            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            if (
                vacuum_state != "returning" and vacuum_state not in DOCKED_STATES
            ):
                await self.hass.services.async_call(
                    "vacuum",
                    "return_to_base",
                    {"entity_id": self.vacuum_entity},
                    blocking=True,
                )
            if self.active_run is not None:
                self.active_run["status"] = "running"
            await self._finish_current_step(status)

        await self._reconcile_active_run(f"current_step_{status}")

    async def async_pause_active_run(self, run_id: str) -> None:
        should_pause_vacuum = False
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            if active_run.get("status") in {
                "paused",
                "pause_requested",
                "home_requested",
                "paused_at_home",
            }:
                raise ValueError("Run is already paused")

            if self._current_step() is None:
                active_run["status"] = "paused"
            else:
                active_run["status"] = "pause_requested"
                should_pause_vacuum = True
            await self._save_runtime()

        if should_pause_vacuum:
            await self.hass.services.async_call(
                "vacuum",
                "pause",
                {"entity_id": self.vacuum_entity},
                blocking=True,
            )

    def _requeue_current_step(self) -> None:
        step = self._current_step()
        if self.active_run is None or step is None:
            return
        step.update(status="pending", started_at=None, finished_at=None)
        step.pop("cleaning_confirmed", None)
        step.pop("payload", None)
        self.active_run["current_step_id"] = None
        self.active_run["next_step_not_before"] = None

    def _low_battery(self) -> bool:
        error = self._related_state(self.vacuum_entity, "sensor", "error")
        return error is not None and error.state == "Low battery"

    async def _wait_for_charge(self) -> None:
        if self.active_run is None:
            return
        self._requeue_current_step()
        self.active_run["status"] = "waiting_for_charge"
        self.last_error = None
        await self._save_runtime()

    async def async_resume_active_run(self, run_id: str) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            current_step = self._current_step()
            if active_run["status"] == "cancel_requested":
                raise ValueError("Run is being cancelled")
            if self._low_battery():
                await self._wait_for_charge()
                return
            if (
                current_step is None
                and self._pending_steps()
                and vacuum_state in RESUMABLE_VACUUM_STATES
            ):
                active_run["status"] = "running"
                active_run.pop("waiting_for_dock", None)
                self.last_error = None
                await self._save_runtime()
                await self._start_next_step()
                return
            if (
                current_step is not None
                and vacuum_state in RESUMABLE_VACUUM_STATES
                and active_run.get("status")
                not in {"home_requested", "cancel_requested"}
            ):
                active_run["status"] = "resume_requested"
                await self._save_runtime()
                await self._restart_current_step(current_step)
                return
            elif active_run.get("status") in {
                "paused",
                "pause_requested",
                "paused_at_home",
            }:
                active_run["status"] = "running"
            else:
                raise ValueError("Run is not resumable")
            await self._save_runtime()

        await self._reconcile_active_run("manual_resume")

    async def async_send_home(self, run_id: str) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            if active_run.get("status") == "paused_at_home" or (
                active_run.get("status") == "home_requested"
                and vacuum_state not in RESUMABLE_VACUUM_STATES
            ):
                raise ValueError("Vacuum is already paused at home or returning home")

            await self.hass.services.async_call(
                "vacuum",
                "return_to_base",
                {"entity_id": self.vacuum_entity},
                blocking=True,
            )
            self._requeue_current_step()
            active_run["status"] = "home_requested"
            self.last_error = None
            await self._save_runtime()

        await self._reconcile_active_run("send_home")

    async def async_cancel_active_run(self, run_id: str) -> None:
        should_stop_vacuum = False
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            if self._current_step() is not None:
                active_run["status"] = "cancel_requested"
                should_stop_vacuum = True
                await self._save_runtime()

        if should_stop_vacuum:
            try:
                await self.hass.services.async_call(
                    "vacuum",
                    "stop",
                    {"entity_id": self.vacuum_entity},
                    blocking=True,
                )
            finally:
                async with self._run_lock:
                    if (
                        self.active_run is not None
                        and self.active_run.get("run_id") == run_id
                    ):
                        await self._finish_active_run("cancelled")
            return

        async with self._run_lock:
            if (
                self.active_run is not None
                and self.active_run.get("run_id") == run_id
            ):
                await self._finish_active_run("cancelled")

    @callback
    def _handle_vacuum_state_change(self, event: Event) -> None:
        old_state = event.data.get("old_state")
        new_state = event.data.get("new_state")
        if new_state is None:
            return
        if self.active_run is not None:
            self.active_run["last_state"] = new_state.state
        previous_state = old_state.state if old_state is not None else "unavailable"
        self.hass.async_create_task(
            self._reconcile_active_run(
                f"state:{previous_state}:{new_state.state}"
            )
        )

    async def _reconcile_active_run(self, trigger: str) -> None:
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
            current_step = self._current_step()
            resume_is_stable = (
                current_step is not None
                and current_step.get("cleaning_confirmed") is True
                and self._start_grace_elapsed(current_step)
            )

            if current_step is not None and run_status in {
                "paused",
                "pause_requested",
            }:
                if run_status == "paused" and trigger == "state:paused:cleaning":
                    await self._restart_current_step(current_step)
                    return
                if vacuum_state == "paused":
                    if run_status != "paused":
                        self.active_run["status"] = "paused"
                        self.last_error = None
                        await self._save_runtime()
                    return
                if vacuum_state == "returning" or vacuum_state in READY_STATES:
                    self._requeue_current_step()
                    if vacuum_state in DOCKED_STATES:
                        self.active_run["status"] = "paused_at_home"
                    elif vacuum_state == "returning":
                        self.active_run["status"] = "home_requested"
                    else:
                        self.active_run["status"] = "paused"
                    self.last_error = None
                    await self._save_runtime()
                    return
                if run_status == "pause_requested" and vacuum_state in {
                    "error",
                    "errored",
                }:
                    self.active_run["status"] = "paused"
                    self.last_error = "Vacuum could not pause. Resolve the error and resume"
                    await self._save_runtime()
                    return

            if run_status == "home_requested":
                if vacuum_state in DOCKED_STATES:
                    self.active_run["status"] = "paused_at_home"
                    self.last_error = None
                elif vacuum_state in {"error", "errored"}:
                    self.last_error = (
                        "Vacuum could not return home. Resume the queue or try Home again"
                    )
                elif vacuum_state == "returning":
                    self.last_error = None
                await self._save_runtime()
                return

            if run_status == "cancel_requested":
                if vacuum_state in READY_STATES:
                    await self._finish_active_run("cancelled")
                return

            if run_status == "waiting_for_charge" and self._pending_steps():
                battery = self._related_state(self.vacuum_entity, "sensor", "battery_level")
                error = self._related_state(self.vacuum_entity, "sensor", "error")
                if (
                    vacuum_state not in DOCKED_STATES
                    or battery is None
                    or battery.state != "100"
                    or error is None
                    or error.state != "No error"
                ):
                    self._notify()
                    return
                self.active_run["status"] = "running"

            if current_step is not None:
                if run_status in {"paused", "pause_requested"}:
                    return

                if self._low_battery():
                    await self._wait_for_charge()
                    return

                if vacuum_state in {"error", "errored"}:
                    # An interrupted attempt cannot complete by returning to base.
                    current_step["cleaning_confirmed"] = False
                    self.active_run["status"] = "running"
                    self.last_error = (
                        f"Vacuum reported an error during {current_step['room_name']}. "
                        "Waiting for it to recover."
                    )
                    await self._save_runtime()
                    return

                if vacuum_state in BAD_STATES:
                    self.last_error = f"Vacuum state is {vacuum_state} during active run."
                    await self._save_runtime()
                    return

                if vacuum_state == "paused":
                    self.active_run["status"] = "paused"
                    self.last_error = None
                    await self._save_runtime()
                    return

                confirmed = current_step.get("cleaning_confirmed") is True
                if vacuum_state == "cleaning":
                    if not confirmed or self.last_error or run_status == "resume_requested":
                        current_step["cleaning_confirmed"] = True
                        if run_status == "resume_requested" and resume_is_stable:
                            self.active_run["status"] = "running"
                        self.last_error = None
                        await self._save_runtime()
                    return

                if vacuum_state == "returning" or vacuum_state in DOCKED_STATES:
                    if confirmed and (run_status != "resume_requested" or resume_is_stable):
                        self.active_run["status"] = "running"
                        await self._finish_current_step()
                        return

                # A start command can be accepted by MQTT without the robot moving.
                # A timeout is a reason to pause, never evidence of completion.
                if vacuum_state == "returning" or (
                    vacuum_state in READY_STATES and self._start_grace_elapsed(current_step)
                ):
                    self._requeue_current_step()
                    if vacuum_state == "returning":
                        self.active_run["status"] = "home_requested"
                    elif vacuum_state in DOCKED_STATES:
                        self.active_run["status"] = "paused_at_home"
                    else:
                        self.active_run["status"] = "paused"
                    self.last_error = (
                        f"Cleaning in {current_step['room_name']} was not confirmed. "
                        "Resume to retry the step."
                    )
                    await self._save_runtime()
                return

            if not self._pending_steps() and self._current_step() is None:
                if (
                    self.active_run.get("waiting_for_dock")
                    and vacuum_state not in DOCKED_STATES
                ):
                    await self._save_runtime()
                    return
                await self._finish_active_run("completed")
                return

            if self.active_run.get("status") in {
                "paused",
                "pause_requested",
                "paused_at_home",
            }:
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

            if (
                self.active_run.get("waiting_for_dock")
                and vacuum_state not in DOCKED_STATES
            ):
                await self._save_runtime()
                return

            if vacuum_state in READY_STATES:
                next_step_not_before = parse_datetime(
                    self.active_run.get("next_step_not_before")
                )
                if (
                    next_step_not_before is not None
                    and dt_util.now() < dt_util.as_local(next_step_not_before)
                ):
                    await self._save_runtime()
                    return
                self.active_run["status"] = "running"
                self.active_run.pop("waiting_for_dock", None)
                await self._start_next_step()

    def _start_grace_elapsed(self, step: dict[str, Any]) -> bool:
        started_at = parse_datetime(step.get("started_at"))
        if started_at is None:
            return False
        return dt_util.now() - dt_util.as_local(started_at) >= STEP_READY_GRACE

    async def _start_next_step(self) -> None:
        if self.active_run is None:
            return
        pending_steps = self._pending_steps()
        if not pending_steps:
            await self._finish_active_run("completed")
            return

        if self._valetudo_robot_id is None:
            self.last_error = "Valetudo MQTT robot is unavailable."
            await self._save_runtime()
            return

        step = pending_steps[0]
        payload = build_step_payload(step)
        started_at = dt_util.now().isoformat()
        step.update(
            {
                "started_at": started_at,
                "cleaning_confirmed": False,
                "payload": payload,
                "status": "running",
            }
        )
        self.active_run["current_step_id"] = str(step["step_id"])
        self.active_run["next_step_not_before"] = None
        self.active_run.pop("waiting_for_dock", None)
        self.last_started = started_at
        self.last_error = None
        await self._save_runtime()

        try:
            await self._send_step_start(step, payload)
        except (HomeAssistantError, RuntimeError) as err:
            self.last_error = str(err)
            self.last_skip_reason = "mqtt_publish_failed"
            if self.active_run is not None:
                step["status"] = "pending"
                step["started_at"] = None
                step["cleaning_confirmed"] = False
                step["payload"] = payload
                self.active_run["current_step_id"] = None
            await self._save_runtime()
            return

        await self._save_runtime()

    async def _restart_current_step(self, step: dict[str, Any]) -> None:
        if self.active_run is None:
            return

        payload = build_step_payload(step)
        started_at = dt_util.now().isoformat()
        step.update(
            {
                "started_at": started_at,
                "finished_at": None,
                "cleaning_confirmed": False,
                "payload": payload,
                "status": "running",
            }
        )
        self.active_run["current_step_id"] = str(step["step_id"])
        self.active_run["next_step_not_before"] = None
        self.active_run["status"] = "resume_requested"
        self.last_started = started_at
        self.last_error = None
        self.last_skip_reason = None
        await self._save_runtime()

        try:
            await self._send_step_start(step, payload)
        except (HomeAssistantError, RuntimeError) as err:
            self.active_run["status"] = "paused"
            self.last_error = f"Could not restore the current cleaning step: {err}"
            self.last_skip_reason = "mqtt_publish_failed"
            try:
                await self.hass.services.async_call(
                    "vacuum",
                    "pause",
                    {"entity_id": self.vacuum_entity},
                    blocking=True,
                )
            except HomeAssistantError:
                pass

        await self._save_runtime()

    async def _send_step_start(
        self, step: dict[str, Any], payload: dict[str, Any]
    ) -> None:
        await self._apply_step_configuration(step, payload)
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

    async def _apply_step_configuration(
        self, step: dict[str, Any], payload: dict[str, Any]
    ) -> None:
        kind = str(step["kind"])
        await self._publish_mqtt(
            "OperationModeControlCapability/preset/set",
            str(payload["mode_preset"]),
        )
        if kind == "vacuum":
            await self._publish_mqtt(
                "FanSpeedControlCapability/preset/set",
                str(payload["fan_preset"]),
            )
        else:
            await self._publish_mqtt(
                "WaterUsageControlCapability/preset/set",
                str(payload["water_preset"]),
            )

    async def _finish_current_step(self, status: str = "done") -> None:
        if self.active_run is None:
            return

        current_step = self._current_step()
        if current_step is None:
            return

        current_step["status"] = status
        current_step["finished_at"] = dt_util.now().isoformat()
        self.active_run["current_step_id"] = None
        self.active_run["waiting_for_dock"] = True
        self.active_run["next_step_not_before"] = (
            dt_util.now() + NEXT_STEP_START_DELAY
        ).isoformat()
        self.last_error = None

        room_id = str(current_step["room_id"])
        if room_is_fully_completed(self._steps(), room_id):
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
        if status not in {"completed", "cancelled"}:
            raise ValueError(f"Unsupported terminal run status: {status}")
        self.active_run = None
        self.last_error = None
        await self._save_runtime()

    def _normalize_active_run(self, value: Any) -> dict[str, Any] | None:
        if not isinstance(value, dict):
            return None
        run_id = value.get("run_id")
        source = value.get("source")
        started_at = value.get("started_at")
        status = value.get("status")
        steps = value.get("steps")
        if (
            not isinstance(run_id, str)
            or source not in {"scheduled", "due", "custom"}
            or not isinstance(started_at, str)
            or status
            not in {
                "waiting_for_charge",
                "running",
                "pause_requested",
                "paused",
                "resume_requested",
                "home_requested",
                "paused_at_home",
                "cancel_requested",
            }
            or not isinstance(steps, list)
        ):
            return None
        return {
            "run_id": run_id,
            "source": source,
            "started_at": started_at,
            "status": status,
            "current_step_id": (
                str(value["current_step_id"])
                if isinstance(value.get("current_step_id"), str)
                else None
            ),
            "steps": [step for step in steps if isinstance(step, dict)],
            "last_state": value.get("last_state"),
            "next_step_not_before": value.get("next_step_not_before"),
            "waiting_for_dock": bool(value.get("waiting_for_dock", False)),
        }

    def _refresh_valetudo_binding(self) -> None:
        self._valetudo_robot_id = self.valetudo_robot_id

    def _find_map_segments_entity(self) -> str | None:
        registry = entity_registry.async_get(self.hass)
        vacuum_entry = registry.async_get(self.vacuum_entity)
        if vacuum_entry is None or vacuum_entry.device_id is None:
            return None

        expected_unique_id = f"{self.valetudo_robot_id}_sensor_MapSegments"
        device_entries = entity_registry.async_entries_for_device(
            registry,
            vacuum_entry.device_id,
        )
        for entry in device_entries:
            if entry.domain == "sensor" and entry.unique_id == expected_unique_id:
                return entry.entity_id
        return None

    @callback
    def _handle_map_segments_change(self, event: Event) -> None:
        self.hass.async_create_task(
            self._sync_rooms_from_map_segments(event.data.get("new_state"))
        )

    async def _sync_rooms_from_map_segments(self, state: State | None) -> None:
        if state is None:
            return

        segments: dict[str, str] = {}
        for raw_segment_id, raw_name in state.attributes.items():
            try:
                segment_id = int(raw_segment_id)
            except (TypeError, ValueError):
                continue
            if isinstance(raw_name, str) and raw_name:
                segments[str(segment_id)] = raw_name
        if not segments:
            return

        current_rooms = self.options[CONF_ROOMS]
        rooms: dict[str, dict[str, Any]] = {}
        for room_id, name in segments.items():
            room = current_rooms.get(room_id)
            if room is None:
                room = default_room_config(room_id, name, int(room_id))
            else:
                room = deepcopy(room)
                room["name"] = name
                room["segment_id"] = int(room_id)
            rooms[room_id] = room

        room_order = [
            room_id
            for room_id in self.options[CONF_ROOM_ORDER]
            if room_id in rooms
        ]
        room_order.extend(room_id for room_id in rooms if room_id not in room_order)
        if rooms == current_rooms and room_order == self.options[CONF_ROOM_ORDER]:
            return

        self.options[CONF_ROOMS] = rooms
        self.options[CONF_ROOM_ORDER] = room_order
        await self._save_options()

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
        room_order = normalize_room_order(
            self.options.get(CONF_ROOM_ORDER), self.options[CONF_ROOMS]
        )
        due_room_order = due_room_ids(self.options, dt_util.now())
        due_ids = set(due_room_order)
        for room_id in room_order:
            room = self.options[CONF_ROOMS][room_id]
            next_clean = room_due_date(room, today).isoformat()
            rooms.append({**room, "id": room_id, "due": room_id in due_ids, "next_clean": next_clean})
        return {
            "scheduler_id": self.entry.entry_id,
            "scheduler_name": self.entry.title,
            "enabled": self.options.get(CONF_ENABLED, False),
            "dismissed_today": today.isoformat()
            in self.options.get("dismissed_dates", []),
            "schedule": deepcopy(self.options[CONF_SCHEDULE]),
            "missed_run_grace_minutes": self.options[CONF_MISSED_RUN_GRACE_MINUTES],
            "mop_after_vacuum_strategy": self.options[CONF_MOP_AFTER_VACUUM_STRATEGY],
            "room_order": list(room_order),
            "favorites": deepcopy(self.options[CONF_FAVORITES]),
            "next_scheduled": self.next_scheduled,
            "last_schedule_run": self.last_schedule_run,
            "rooms": rooms,
            "due_room_ids": due_room_order,
            "active_run": self._serialize_active_run(),
            "last_error": self.last_error,
            "last_skip_reason": self.last_skip_reason,
            "last_dry_run": deepcopy(self.last_dry_run),
            "vacuum_entity": self.vacuum_entity,
            "vacuum_status": self._debug_vacuum_snapshot(),
        }

    def _serialize_active_run(self) -> dict[str, Any] | None:
        if self.active_run is None:
            return None

        steps = []
        for step in self._steps():
            serialized_step = {
                "step_id": str(step["step_id"]),
                "room_id": str(step["room_id"]),
                "room_name": str(step["room_name"]),
                "segment_id": int(step["segment_id"]),
                "kind": str(step["kind"]),
                **(
                    {
                        "iterations": int(step["iterations"]),
                        "suction_level": int(step["suction_level"]),
                    }
                    if step["kind"] == "vacuum"
                    else {"water_volume": int(step["water_volume"])}
                ),
                "status": str(step["status"]),
                "started_at": step.get("started_at"),
                "finished_at": step.get("finished_at"),
            }
            steps.append(serialized_step)

        return {
            "run_id": str(self.active_run["run_id"]),
            "source": str(self.active_run["source"]),
            "started_at": str(self.active_run["started_at"]),
            "status": str(self.active_run["status"]),
            "current_step_id": self.active_run.get("current_step_id"),
            "steps": steps,
        }


def interval_seconds(seconds: int):
    return timedelta(seconds=seconds)
