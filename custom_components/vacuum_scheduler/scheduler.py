from __future__ import annotations

import asyncio
import logging
from collections.abc import Callable
from copy import deepcopy
from datetime import datetime, time, timedelta
from typing import Any
from uuid import uuid4

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import Event, HomeAssistant, State, callback
from homeassistant.exceptions import ConfigEntryNotReady, HomeAssistantError
from homeassistant.helpers import entity_registry
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.event import (
    async_track_state_change_event,
    async_track_time_interval,
)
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
from .errors import SchedulerError
from .favorites import REFERENCE, find_favorite, save_favorite
from .model import (
    GLOBAL_PATCH,
    ROOM_PATCH,
    build_step_payload,
    compile_plan_steps,
    default_room_config,
    due_room_ids,
    next_schedule_after,
    normalize_options,
    normalize_room_order,
    parse_datetime,
    plan_input,
    room_due_date,
    room_is_fully_completed,
    validate_plan_steps,
)
from .run_machine import RECOVERABLE, Effect, Observation, available_actions, reconcile
from .schedule import ScheduleDecision, schedule_decision, validate_schedule
from .valetudo import STATUS_FIELDS, discover_entities, send_step

_LOGGER = logging.getLogger(__name__)
SIGNAL_CHANGED = f"{DOMAIN}_changed"
Listener = Callable[[], None]
RUN_RECONCILE_INTERVAL = 15
STEP_READY_GRACE = timedelta(seconds=15)
NEXT_STEP_START_DELAY = timedelta(seconds=5)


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
        self._vacuum = entry.data[CONF_VACUUM_ENTITY]
        self._sensors: dict[str, str] = {}
        self._last_saved: dict[str, Any] | None = None
        self._save_lock = asyncio.Lock()
        self._today = dt_util.now().date()
        self._map_segments_entity: str | None = None

    @property
    def vacuum_entity(self) -> str:
        return self._vacuum

    @property
    def valetudo_robot_id(self) -> str | None:
        value = self.entry.data.get(CONF_VALETUDO_ROBOT_ID)
        return str(value) if isinstance(value, str) and value else None

    async def async_start(self) -> None:
        stored = await self.store.async_load()
        if isinstance(stored, dict):
            if "options" in stored:
                self.options = normalize_options(stored["options"])
            self.active_run = self._normalize_active_run(stored.get("active_run"))
            self.last_error = stored.get("last_error")
            self.last_skip_reason = stored.get("last_skip_reason")
            self.last_started = stored.get("last_started")
            self.last_schedule_run = stored.get("last_schedule_run")
            self.next_scheduled = stored.get("next_scheduled")
            self.last_dry_run = stored.get("last_dry_run")

        if robot_id := self.valetudo_robot_id:
            registry = entity_registry.async_get(self.hass)
            vacuum = registry.async_get_entity_id(
                "vacuum", "mqtt", f"{robot_id}_vacuum"
            )
            if not vacuum:
                raise ConfigEntryNotReady("Waiting for Valetudo MQTT discovery")
            self._vacuum = vacuum
            self._sensors = discover_entities(self.hass, self._vacuum, robot_id)
            self._unsub.append(
                self.hass.bus.async_listen(
                    entity_registry.EVENT_ENTITY_REGISTRY_UPDATED,
                    self._registry_updated,
                )
            )
        self._map_segments_entity = self._sensors.get("MapSegments")
        if self._map_segments_entity is not None:
            await self._sync_rooms_from_map_segments(
                self.hass.states.get(self._map_segments_entity)
            )
        await self._ensure_next_scheduled(dt_util.now())

        self._unsub.append(
            async_track_time_interval(
                self.hass, self._handle_minute, timedelta(seconds=60)
            )
        )
        self._unsub.append(
            async_track_time_interval(
                self.hass,
                self._handle_run_reconcile_interval,
                timedelta(seconds=RUN_RECONCILE_INTERVAL),
            )
        )

        self._unsub.append(
            async_track_state_change_event(
                self.hass,
                [
                    self.vacuum_entity,
                    *(
                        entity
                        for key, entity in self._sensors.items()
                        if key != "MapSegments"
                    ),
                ],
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

        self.entry.async_create_background_task(
            self.hass, self.async_maybe_run(dt_util.now()), "vacuum schedule"
        )
        self.entry.async_create_background_task(
            self.hass, self._reconcile_active_run(), "vacuum recovery"
        )

    @callback
    def _registry_updated(self, event: Event) -> None:
        data = event.data
        entity_id = data["entity_id"]
        old_id = data.get("old_entity_id", entity_id)
        if old_id == self.vacuum_entity or old_id in self._sensors.values():
            if (
                old_id != entity_id
                or data["action"] == "remove"
                or "disabled_by" in data.get("changes", {})
            ):
                self.hass.config_entries.async_schedule_reload(self.entry.entry_id)
            return
        if data["action"] != "create" and "disabled_by" not in data.get("changes", {}):
            return
        robot_id = self.valetudo_robot_id
        if (
            robot_id
            and entity_id
            in discover_entities(self.hass, self.vacuum_entity, robot_id).values()
        ):
            self.hass.config_entries.async_schedule_reload(self.entry.entry_id)

    async def async_stop(self) -> None:
        for unsub in self._unsub:
            unsub()
        self._unsub.clear()
        await self._save_runtime()

    def add_listener(self, listener: Listener) -> Callable[[], None]:
        self._listeners.append(listener)
        return lambda: self._listeners.remove(listener)

    def _notify(self) -> None:
        for listener in tuple(self._listeners):
            listener()
        async_dispatcher_send(self.hass, SIGNAL_CHANGED)

    async def _save_runtime(self) -> None:
        # Keep progress, room history and the schedule in a single atomic record.
        async with self._save_lock:
            data = {
                "options": self.options,
                "active_run": self.active_run,
                "last_error": self.last_error,
                "last_skip_reason": self.last_skip_reason,
                "last_started": self.last_started,
                "last_schedule_run": self.last_schedule_run,
                "next_scheduled": self.next_scheduled,
                "last_dry_run": self.last_dry_run,
            }
            if self._last_saved == data:
                return
            snapshot = deepcopy(data)
            await self.store.async_save(snapshot)
            self._last_saved = snapshot
        self._notify()

    async def _handle_minute(self, now: datetime) -> None:
        today = dt_util.as_local(now).date()
        if self._today != today:
            self._today = today
            self._notify()
        await self.async_maybe_run(now)

    async def _handle_run_reconcile_interval(self, now: datetime) -> None:
        del now
        await self._reconcile_active_run()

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
        decision = schedule_decision(
            now,
            due_at,
            self.last_schedule_run,
            self.options[CONF_MISSED_RUN_GRACE_MINUTES],
        )
        if decision == ScheduleDecision.WAIT or due_at is None:
            return
        if decision == ScheduleDecision.ADVANCE:
            await self._advance_next_schedule(due_at)
            return
        due_key = due_at.isoformat()
        if decision == ScheduleDecision.EXPIRE:
            self.last_schedule_run = due_key
            await self._advance_next_schedule(
                due_at, skip_reason="missed_schedule_expired"
            )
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
            raise SchedulerError(
                "invalid_plan", "Plan source must be scheduled, due, or custom"
            )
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
            raise SchedulerError(
                "invalid_plan", "Plan source must be scheduled, due, or custom"
            )
        normalized_steps = validate_plan_steps(steps, self.options[CONF_ROOMS])
        if not normalized_steps:
            raise SchedulerError(
                "invalid_plan", "A plan must contain at least one step"
            )

        if self.valetudo_robot_id is None:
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
                "next_step_not_before": None,
            }
            self.last_started = started_at
            self.last_error = None
            self.last_skip_reason = None
            await self._save_runtime()

        await self._reconcile_active_run()
        return {"started": True}

    def _build_run_step(self, step: dict[str, Any]) -> dict[str, Any]:
        room = self.options[CONF_ROOMS][str(step["room_id"])]
        return {
            "step_id": str(uuid4()),
            **step,
            "room_name": room["name"],
            "segment_id": room["segment_id"],
            "status": "pending",
            "started_at": None,
            "finished_at": None,
        }

    def _has_live_run(self) -> bool:
        return self.active_run is not None and str(
            self.active_run.get("status")
        ) not in {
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
        return [step for step in self._steps() if step.get("status") == "pending"]

    async def _skip(self, reason: str) -> dict[str, Any]:
        self.last_skip_reason = reason
        await self._save_runtime()
        return {"started": False, "reason": reason}

    async def _ensure_next_scheduled(self, now: datetime) -> datetime | None:
        if self.next_scheduled:
            scheduled = parse_datetime(self.next_scheduled)
            if scheduled is not None:
                return dt_util.as_local(scheduled)

        scheduled = next_schedule_after(
            self.options, dt_util.as_local(now - timedelta(minutes=1))
        )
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
        await self._advance_next_schedule(
            datetime.combine(now.date(), time.max, tzinfo=now.tzinfo),
            skip_reason="schedule_dismissed",
        )

    async def async_mark_rooms_clean(
        self, room_ids: list[str] | tuple[str, ...]
    ) -> None:
        cleaned = dt_util.now().isoformat()
        for room_id in room_ids:
            room = self.options[CONF_ROOMS].get(str(room_id))
            if room:
                room["last_cleaned"] = cleaned
                room["skipped_date"] = None
        await self._save_runtime()

    async def async_skip_rooms_today(
        self, room_ids: list[str] | tuple[str, ...]
    ) -> None:
        skipped_date = dt_util.now().date().isoformat()
        for room_id in room_ids:
            room = self.options[CONF_ROOMS].get(str(room_id))
            if room:
                room["skipped_date"] = (
                    None if room.get("skipped_date") == skipped_date else skipped_date
                )
        await self._save_runtime()

    async def async_update_room(self, room_id: str, data: dict[str, Any]) -> None:
        room = self.options[CONF_ROOMS].get(str(room_id))
        if room is None:
            raise SchedulerError("unknown_room", f"Unknown room_id: {room_id}")
        room.update(ROOM_PATCH(data))
        await self._save_runtime()

    async def async_save_favorite(self, favorite: dict[str, Any]) -> None:
        save_favorite(self.options[CONF_FAVORITES], favorite, self.options[CONF_ROOMS])
        await self._save_runtime()

    async def async_delete_favorite(self, reference: dict[str, Any]) -> None:
        favorites = self.options[CONF_FAVORITES]
        del favorites[find_favorite(favorites, REFERENCE(reference))]
        await self._save_runtime()

    async def async_update_global(self, data: dict[str, Any]) -> None:
        schedule = (
            validate_schedule(data[CONF_SCHEDULE]) if CONF_SCHEDULE in data else None
        )
        data = GLOBAL_PATCH(data)
        previous = (self.options[CONF_ENABLED], self.options[CONF_SCHEDULE])
        if CONF_ROOM_ORDER in data:
            data[CONF_ROOM_ORDER] = normalize_room_order(
                data[CONF_ROOM_ORDER], self.options[CONF_ROOMS]
            )
        if schedule is not None:
            data[CONF_SCHEDULE] = schedule
        self.options.update(data)
        if previous != (self.options[CONF_ENABLED], self.options[CONF_SCHEDULE]):
            await self._advance_next_schedule(dt_util.now() - timedelta(minutes=1))
        else:
            await self._save_runtime()

    def _require_active_run(self, run_id: str) -> dict[str, Any]:
        if not self._has_live_run() or self.active_run is None:
            raise SchedulerError("run_changed", "No active run")
        if self.active_run.get("run_id") != run_id:
            raise SchedulerError("run_changed", "Active run does not match run_id")
        return self.active_run

    async def async_append_steps(
        self, run_id: str, steps: list[dict[str, Any]]
    ) -> None:
        normalized_steps = validate_plan_steps(steps, self.options[CONF_ROOMS])
        if not normalized_steps:
            raise SchedulerError("invalid_plan", "At least one step is required")

        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            validate_plan_steps(
                [plan_input(step) for step in self._steps()] + normalized_steps,
                self.options[CONF_ROOMS],
            )
            active_run["steps"].extend(
                self._build_run_step(step) for step in normalized_steps
            )
            await self._save_runtime()

        await self._reconcile_active_run()

    async def async_reorder_pending_steps(
        self, run_id: str, step_ids: list[str]
    ) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            pending_steps = self._pending_steps()
            pending_ids = [str(step["step_id"]) for step in pending_steps]
            if len(step_ids) != len(set(step_ids)) or set(step_ids) != set(pending_ids):
                raise SchedulerError(
                    "step_changed",
                    "step_ids must contain exactly the current pending steps",
                )

            by_id = {step["step_id"]: step for step in pending_steps}
            reordered = iter(by_id[step_id] for step_id in step_ids)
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
                raise SchedulerError("step_changed", "Unknown step_id")
            if step.get("status") != "pending":
                raise SchedulerError(
                    "step_changed", "Only pending steps can be removed"
                )
            active_run["steps"] = [
                candidate
                for candidate in self._steps()
                if candidate.get("step_id") != step_id
            ]
            if room_is_fully_completed(self._steps(), str(step["room_id"])):
                await self.async_mark_rooms_clean([str(step["room_id"])])
            await self._save_runtime()

        await self._reconcile_active_run()

    async def async_finish_current_step(
        self, run_id: str, step_id: str, status: str
    ) -> None:
        if status not in {"done", "skipped"}:
            raise SchedulerError(
                "invalid_plan", "Current step status must be done or skipped"
            )

        async with self._run_lock:
            self._require_active_run(run_id)
            current_step = self._current_step()
            if current_step is None or str(current_step["step_id"]) != step_id:
                raise SchedulerError("step_changed", "The active cleaning step changed")

            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            if vacuum_state != "returning" and vacuum_state not in DOCKED_STATES:
                await self.hass.services.async_call(
                    "vacuum",
                    "return_to_base",
                    {"entity_id": self.vacuum_entity},
                    blocking=True,
                )
            if self.active_run is not None:
                self.active_run["status"] = "running"
            await self._finish_current_step(status)

        await self._reconcile_active_run()

    async def async_pause_active_run(self, run_id: str) -> None:
        async with self._run_lock:
            run = self._require_active_run(run_id)
            state = self._runtime_vacuum_state()
            if "pause" not in available_actions(
                run["status"], state.state if state else "unavailable"
            ):
                raise SchedulerError("pause_unavailable", "Cannot pause this run")
            if self._current_step() is None:
                run["status"] = "paused"
            else:
                await self.hass.services.async_call(
                    "vacuum", "pause", {"entity_id": self.vacuum_entity}, blocking=True
                )
                run["status"] = "pause_requested"
                run["pause_requested_at"] = dt_util.now().isoformat()
            await self._save_runtime()

    def _requeue_current_step(self) -> None:
        step = self._current_step()
        if self.active_run is None or step is None:
            return
        step.update(status="pending", started_at=None, finished_at=None)
        step.pop("cleaning_confirmed", None)
        step.pop("payload", None)
        self.active_run["current_step_id"] = None
        self.active_run["next_step_not_before"] = None

    async def async_resume_active_run(self, run_id: str) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            current_step = self._current_step()
            if self._sensor_value("error") == "Low battery":
                self._requeue_current_step()
                active_run["status"] = "waiting_for_charge"
                self.last_error = None
                await self._save_runtime()
                return
            if "resume" not in available_actions(active_run["status"], vacuum_state):
                raise SchedulerError("not_resumable", "Run is not resumable")
            if (
                current_step is None
                and self._pending_steps()
                and vacuum_state in RECOVERABLE
            ):
                active_run["status"] = "running"
                active_run.pop("waiting_for_dock", None)
                self.last_error = None
                await self._save_runtime()
                await self._start_next_step()
                return
            if (
                current_step is not None
                and vacuum_state in RECOVERABLE
                and active_run.get("status") != "home_requested"
            ):
                await self._restart_current_step(current_step)
                return
            elif active_run.get("status") in {
                "paused",
                "pause_requested",
                "paused_at_home",
            }:
                active_run["status"] = "running"
            else:
                raise SchedulerError("not_resumable", "Run is not resumable")
            await self._save_runtime()

        await self._reconcile_active_run()

    async def async_send_home(self, run_id: str) -> None:
        async with self._run_lock:
            active_run = self._require_active_run(run_id)
            state = self._runtime_vacuum_state()
            vacuum_state = state.state if state else "unavailable"
            if "home" not in available_actions(active_run["status"], vacuum_state):
                raise SchedulerError(
                    "home_unavailable",
                    "Vacuum is already paused at home or returning home",
                )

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

        await self._reconcile_active_run()

    async def async_cancel_active_run(self, run_id: str) -> None:
        async with self._run_lock:
            self._require_active_run(run_id)
            if self._current_step() is not None:
                await self.hass.services.async_call(
                    "vacuum", "stop", {"entity_id": self.vacuum_entity}, blocking=True
                )
            await self._finish_active_run("cancelled")

    @callback
    def _handle_vacuum_state_change(self, event: Event) -> None:
        old = event.data.get("old_state")
        new = event.data.get("new_state")
        resumed = bool(
            event.data["entity_id"] == self.vacuum_entity
            and old
            and new
            and old.state == "paused"
            and new.state == "cleaning"
        )
        self._notify()
        if self._has_live_run():
            self.entry.async_create_background_task(
                self.hass,
                self._reconcile_active_run(resumed=resumed),
                "vacuum observation",
            )

    async def _reconcile_active_run(self, *, resumed: bool = False) -> None:
        async with self._run_lock:
            run = self.active_run
            if not run:
                return
            state = self._runtime_vacuum_state()
            robot = Observation(
                state.state if state else "unavailable",
                self._sensor_value("error"),
                self._sensor_value("battery_level"),
                resumed,
            )
            step = self._current_step()
            now = dt_util.now()
            started = parse_datetime(step.get("started_at")) if step else None
            pause_at = parse_datetime(run.get("pause_requested_at"))
            next_start = parse_datetime(run.get("next_step_not_before"))
            transition = reconcile(
                run["status"],
                robot,
                current=step is not None,
                pending=bool(self._pending_steps()),
                confirmed=bool(step and step.get("cleaning_confirmed")),
                grace_elapsed=bool(started and now - started >= STEP_READY_GRACE),
                waiting_for_dock=bool(run.get("waiting_for_dock")),
                delay_elapsed=not next_start or now >= next_start,
                pause_expired=not pause_at or now - pause_at >= STEP_READY_GRACE,
            )
            if transition.status:
                run["status"] = transition.status
                run.pop("pause_requested_at", None)
            if transition.confirmed is not None and step:
                step["cleaning_confirmed"] = transition.confirmed
            if (
                transition.status
                or transition.error
                or run["status"] == "waiting_for_charge"
            ):
                self.last_error = transition.error
            match transition.effect:
                case Effect.COMPLETE_RUN:
                    await self._finish_active_run("completed")
                case Effect.COMPLETE_STEP:
                    await self._finish_current_step()
                case Effect.START:
                    await self._start_next_step()
                case Effect.RESTART:
                    await self._restart_current_step(step)
                case Effect.REQUEUE:
                    self._requeue_current_step()
                    await self._save_runtime()
                case Effect.WAIT:
                    if (
                        transition.status
                        or transition.error
                        or transition.confirmed is not None
                        or run["status"] == "waiting_for_charge"
                    ):
                        await self._save_runtime()

    async def _start_next_step(self) -> None:
        if self.active_run is None:
            return
        pending_steps = self._pending_steps()
        if not pending_steps:
            await self._finish_active_run("completed")
            return

        if self.valetudo_robot_id is None:
            self.last_error = "valetudo_unavailable"
            await self._save_runtime()
            return

        await self._start_step(pending_steps[0], restart=False)

    async def _restart_current_step(self, step: dict[str, Any]) -> None:
        await self._start_step(step, restart=True)

    async def _start_step(self, step: dict[str, Any], *, restart: bool) -> None:
        run = self.active_run
        if run is None:
            return
        payload = build_step_payload(step)
        started = dt_util.now().isoformat()
        step.update(
            started_at=started,
            finished_at=None,
            cleaning_confirmed=False,
            status="running",
        )
        run.update(
            current_step_id=step["step_id"],
            next_step_not_before=None,
            status="resume_requested" if restart else "running",
        )
        run.pop("waiting_for_dock", None)
        self.last_started = started
        self.last_error = None
        self.last_skip_reason = None
        await self._save_runtime()
        try:
            prefix = self.entry.data.get("mqtt_prefix", "valetudo")
            await send_step(self.hass, f"{prefix}/{self.valetudo_robot_id}", payload)
        except (HomeAssistantError, RuntimeError, TimeoutError):
            _LOGGER.exception("Could not publish cleaning step")
            self._requeue_current_step()
            run["status"] = "paused"
            self.last_error = "mqtt_publish_failed"
            self.last_skip_reason = "mqtt_publish_failed"
            await self._save_runtime()
            if restart:
                try:
                    await self.hass.services.async_call(
                        "vacuum",
                        "pause",
                        {"entity_id": self.vacuum_entity},
                        blocking=True,
                    )
                except HomeAssistantError:
                    _LOGGER.exception("Could not pause after failed restart")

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
            "pause_requested_at": value.get("pause_requested_at"),
            "next_step_not_before": value.get("next_step_not_before"),
            "waiting_for_dock": bool(value.get("waiting_for_dock", False)),
        }

    @callback
    def _handle_map_segments_change(self, event: Event) -> None:
        self.entry.async_create_background_task(
            self.hass,
            self._sync_rooms_from_map_segments(event.data.get("new_state")),
            "vacuum map update",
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
            room_id for room_id in self.options[CONF_ROOM_ORDER] if room_id in rooms
        ]
        room_order.extend(room_id for room_id in rooms if room_id not in room_order)
        if rooms == current_rooms and room_order == self.options[CONF_ROOM_ORDER]:
            return

        self.options[CONF_ROOMS] = rooms
        self.options[CONF_ROOM_ORDER] = room_order
        await self._save_runtime()

    def _runtime_vacuum_state(self) -> State | None:
        return self.hass.states.get(self.vacuum_entity)

    def _sensor_value(self, key: str) -> str | None:
        entity_id = self._sensors.get(key)
        state = self.hass.states.get(entity_id) if entity_id else None
        return state.state if state else None

    def _vacuum_snapshot(self) -> dict[str, str]:
        state = self._runtime_vacuum_state()
        snapshot = {"state": state.state if state else "unavailable"}
        for key in STATUS_FIELDS:
            if (value := self._sensor_value(key)) is not None:
                snapshot[key] = value
        return snapshot

    def serialize_state(self) -> dict[str, Any]:
        now = dt_util.now()
        today = now.date()
        vacuum = self._vacuum_snapshot()
        rooms = []
        room_order = normalize_room_order(
            self.options.get(CONF_ROOM_ORDER), self.options[CONF_ROOMS]
        )
        due_room_order = due_room_ids(self.options, now)
        due_ids = set(due_room_order)
        for room_id in room_order:
            room = self.options[CONF_ROOMS][room_id]
            next_clean = room_due_date(room, today).isoformat()
            rooms.append(
                {
                    **room,
                    "id": room_id,
                    "due": room_id in due_ids,
                    "next_clean": next_clean,
                }
            )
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
            "active_run": self._serialize_active_run(vacuum["state"]),
            "last_error": self.last_error,
            "last_skip_reason": self.last_skip_reason,
            "last_dry_run": deepcopy(self.last_dry_run),
            "vacuum_entity": self.vacuum_entity,
            "vacuum_status": vacuum,
        }

    def _serialize_active_run(self, state: str) -> dict[str, Any] | None:
        if self.active_run is None:
            return None

        steps = []
        for step in self._steps():
            serialized_step = {
                "step_id": str(step["step_id"]),
                **plan_input(step),
                "room_name": step["room_name"],
                "segment_id": step["segment_id"],
                "status": str(step["status"]),
                "started_at": step.get("started_at"),
                "finished_at": step.get("finished_at"),
            }
            steps.append(serialized_step)

        return {
            "run_id": str(self.active_run["run_id"]),
            "available_actions": available_actions(self.active_run["status"], state),
            "source": str(self.active_run["source"]),
            "started_at": str(self.active_run["started_at"]),
            "status": str(self.active_run["status"]),
            "current_step_id": self.active_run.get("current_step_id"),
            "steps": steps,
        }
