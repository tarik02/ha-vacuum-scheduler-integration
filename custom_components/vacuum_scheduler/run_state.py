"""Pure helpers for run state, map segment syncing and dashboard serialization."""

from __future__ import annotations

from collections.abc import Mapping
from copy import deepcopy
from datetime import datetime
from typing import Any
from uuid import uuid4

from .const import (
    CONF_ENABLED,
    CONF_FAVORITES,
    CONF_MISSED_RUN_GRACE_MINUTES,
    CONF_MOP_AFTER_VACUUM_STRATEGY,
    CONF_ROOM_ORDER,
    CONF_ROOMS,
    CONF_SCHEDULE,
)
from .model import (
    ActiveRun,
    RoomConfig,
    RunStep,
    SchedulerOptions,
    default_room_config,
    due_room_ids,
    normalize_room_order,
    plan_input,
    room_due_date,
)
from .run_machine import available_actions

ACTIVE_RUN_SOURCES = frozenset({"scheduled", "due", "custom"})
LIVE_RUN_STATUSES = frozenset(
    {
        "waiting_for_charge",
        "running",
        "pause_requested",
        "paused",
        "resume_requested",
        "home_requested",
        "paused_at_home",
    }
)


def build_run_step(step: dict[str, Any], room: RoomConfig) -> RunStep:
    return {
        "step_id": str(uuid4()),
        **step,
        "room_name": room["name"],
        "segment_id": room["segment_id"],
        "status": "pending",
        "started_at": None,
        "finished_at": None,
    }


def normalize_active_run(value: Any) -> ActiveRun | None:
    if not isinstance(value, dict):
        return None
    run_id = value.get("run_id")
    source = value.get("source")
    started_at = value.get("started_at")
    status = value.get("status")
    steps = value.get("steps")
    if (
        not isinstance(run_id, str)
        or source not in ACTIVE_RUN_SOURCES
        or not isinstance(started_at, str)
        or status not in LIVE_RUN_STATUSES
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


def parse_map_segments(attributes: Mapping[str, Any]) -> dict[str, str]:
    segments: dict[str, str] = {}
    for raw_segment_id, raw_name in attributes.items():
        try:
            segment_id = int(raw_segment_id)
        except (TypeError, ValueError):
            continue
        if isinstance(raw_name, str) and raw_name:
            segments[str(segment_id)] = raw_name
    return segments


def sync_rooms_from_segments(
    options: SchedulerOptions, segments: dict[str, str]
) -> tuple[dict[str, RoomConfig], list[str]] | None:
    if not segments:
        return None

    current_rooms = options[CONF_ROOMS]
    rooms: dict[str, RoomConfig] = {}
    for room_id, name in segments.items():
        room = current_rooms.get(room_id)
        if room is None:
            room = default_room_config(room_id, name, int(room_id))
        else:
            room = deepcopy(room)
            room["name"] = name
            room["segment_id"] = int(room_id)
        rooms[room_id] = room

    room_order = [room_id for room_id in options[CONF_ROOM_ORDER] if room_id in rooms]
    room_order.extend(room_id for room_id in rooms if room_id not in room_order)
    if rooms == current_rooms and room_order == options[CONF_ROOM_ORDER]:
        return None
    return rooms, room_order


def serialize_active_run(
    active_run: ActiveRun | None, vacuum_state: str
) -> dict[str, Any] | None:
    if active_run is None:
        return None

    raw_steps = active_run.get("steps")
    steps = [
        {
            "step_id": str(step["step_id"]),
            **plan_input(step),
            "room_name": step["room_name"],
            "segment_id": step["segment_id"],
            "status": str(step["status"]),
            "started_at": step.get("started_at"),
            "finished_at": step.get("finished_at"),
        }
        for step in (raw_steps if isinstance(raw_steps, list) else [])
        if isinstance(step, dict)
    ]

    return {
        "run_id": str(active_run["run_id"]),
        "available_actions": available_actions(active_run["status"], vacuum_state),
        "source": str(active_run["source"]),
        "started_at": str(active_run["started_at"]),
        "status": str(active_run["status"]),
        "current_step_id": active_run.get("current_step_id"),
        "steps": steps,
    }


def serialize_scheduler_state(
    *,
    scheduler_id: str,
    scheduler_name: str,
    options: SchedulerOptions,
    active_run: ActiveRun | None,
    now: datetime,
    next_scheduled: str | None,
    last_schedule_run: str | None,
    last_error: str | None,
    last_skip_reason: str | None,
    last_dry_run: dict[str, Any] | None,
    vacuum_entity: str,
    vacuum_status: dict[str, str],
) -> dict[str, Any]:
    today = now.date()
    room_order = normalize_room_order(options.get(CONF_ROOM_ORDER), options[CONF_ROOMS])
    due_room_order = due_room_ids(options, now)
    due_ids = set(due_room_order)
    rooms = [
        {
            **room,
            "id": room_id,
            "due": room_id in due_ids,
            "next_clean": room_due_date(room, today).isoformat(),
        }
        for room_id in room_order
        if (room := options[CONF_ROOMS][room_id])
    ]
    return {
        "scheduler_id": scheduler_id,
        "scheduler_name": scheduler_name,
        "enabled": options.get(CONF_ENABLED, False),
        "dismissed_today": today.isoformat() in options.get("dismissed_dates", []),
        "schedule": deepcopy(options[CONF_SCHEDULE]),
        "missed_run_grace_minutes": options[CONF_MISSED_RUN_GRACE_MINUTES],
        "mop_after_vacuum_strategy": options[CONF_MOP_AFTER_VACUUM_STRATEGY],
        "room_order": list(room_order),
        "favorites": deepcopy(options[CONF_FAVORITES]),
        "next_scheduled": next_scheduled,
        "last_schedule_run": last_schedule_run,
        "rooms": rooms,
        "due_room_ids": due_room_order,
        "active_run": serialize_active_run(active_run, vacuum_status["state"]),
        "last_error": last_error,
        "last_skip_reason": last_skip_reason,
        "last_dry_run": deepcopy(last_dry_run),
        "vacuum_entity": vacuum_entity,
        "vacuum_status": vacuum_status,
    }
