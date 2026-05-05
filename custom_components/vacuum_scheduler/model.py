from __future__ import annotations

from copy import deepcopy
from datetime import date, datetime, time, timedelta
from typing import Any

from .const import (
    CLEANING_MODES,
    CONF_ENABLED,
    CONF_MISSED_RUN_GRACE_MINUTES,
    CONF_MOP_AFTER_VACUUM_STRATEGY,
    CONF_ROOMS,
    CONF_SCHEDULE,
    DEFAULT_CLEANING_MODE,
    DEFAULT_FREQUENCY_DAYS,
    DEFAULT_MISSED_RUN_GRACE_MINUTES,
    DEFAULT_MOP_AFTER_VACUUM_STRATEGY,
    DEFAULT_REPEATS,
    DEFAULT_ROOMS,
    DEFAULT_SCHEDULE,
    DEFAULT_SUCTION_LEVEL,
    DEFAULT_WATER_VOLUME,
    MOP_AFTER_VACUUM_STRATEGIES,
    WEEKDAYS,
)

VALETUDO_MODE_PRESETS = {
    "vacuum": "vacuum",
    "mop": "mop",
    "vacuum_mop": "vacuum_and_mop",
    "mop_after_vacuum": "vacuum_then_mop",
}

VALETUDO_FAN_PRESETS = {
    0: "low",
    1: "medium",
    2: "high",
    3: "max",
}

VALETUDO_WATER_PRESETS = {
    1: "min",
    2: "low",
    3: "medium",
    4: "high",
    5: "max",
}

TASK_MODE_LABELS = {
    "vacuum": "Vacuum",
    "mop": "Mop",
    "vacuum_mop": "Vacuum + mop",
    "mop_after_vacuum": "Mop after vacuum",
}

TERMINAL_TASK_STATUSES = {"done", "skipped", "cancelled", "failed"}


def default_room_config(room_id: str, room: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": room_id,
        "name": room["name"],
        "segment_id": int(room["segment_id"]),
        "enabled": True,
        "frequency_days": DEFAULT_FREQUENCY_DAYS,
        "cleaning_mode": DEFAULT_CLEANING_MODE,
        "repeats": DEFAULT_REPEATS,
        "suction_level": DEFAULT_SUCTION_LEVEL,
        "water_volume": DEFAULT_WATER_VOLUME,
        "last_cleaned": None,
        "skipped_date": None,
    }


def default_options() -> dict[str, Any]:
    return {
        CONF_ENABLED: False,
        CONF_SCHEDULE: list(DEFAULT_SCHEDULE),
        CONF_MISSED_RUN_GRACE_MINUTES: DEFAULT_MISSED_RUN_GRACE_MINUTES,
        CONF_MOP_AFTER_VACUUM_STRATEGY: DEFAULT_MOP_AFTER_VACUUM_STRATEGY,
        CONF_ROOMS: {
            room_id: default_room_config(room_id, room)
            for room_id, room in DEFAULT_ROOMS.items()
        },
        "dismissed_dates": [],
    }


def normalize_options(options: dict[str, Any] | None) -> dict[str, Any]:
    normalized = default_options()
    if not options:
        return normalized

    normalized[CONF_ENABLED] = bool(options.get(CONF_ENABLED, normalized[CONF_ENABLED]))
    if CONF_MISSED_RUN_GRACE_MINUTES in options:
        normalized[CONF_MISSED_RUN_GRACE_MINUTES] = max(
            0, int(options[CONF_MISSED_RUN_GRACE_MINUTES])
        )
    strategy = options.get(CONF_MOP_AFTER_VACUUM_STRATEGY)
    if strategy in MOP_AFTER_VACUUM_STRATEGIES:
        normalized[CONF_MOP_AFTER_VACUUM_STRATEGY] = str(strategy)

    normalized[CONF_SCHEDULE] = normalize_schedule(options.get(CONF_SCHEDULE))

    rooms = options.get(CONF_ROOMS)
    if isinstance(rooms, dict):
        for room_id, base in normalized[CONF_ROOMS].items():
            value = rooms.get(room_id)
            if isinstance(value, dict):
                base.update(normalize_room_patch(value))

    dismissed_dates = options.get("dismissed_dates")
    if isinstance(dismissed_dates, list):
        normalized["dismissed_dates"] = [
            value for value in dismissed_dates if isinstance(value, str)
        ]

    return normalized


def normalize_schedule(value: Any) -> list[dict[str, Any]]:
    if not isinstance(value, list):
        return []

    schedule: list[dict[str, Any]] = []
    used_ids: set[str] = set()
    for index, item in enumerate(value):
        normalized = normalize_schedule_item(item, index)
        if normalized["id"] in used_ids:
            normalized["id"] = f"{normalized['id']}-{index + 1}"
        used_ids.add(normalized["id"])
        schedule.append(normalized)
    return schedule


def normalize_schedule_item(value: Any, index: int) -> dict[str, Any]:
    item = value if isinstance(value, dict) else {}
    days = item.get("days")
    if not isinstance(days, list):
        days = [item.get("day")]
    normalized_days = [day for day in days if day in WEEKDAYS]
    if not normalized_days:
        normalized_days = [WEEKDAYS[index % len(WEEKDAYS)]]

    item_id = item.get("id")
    if not isinstance(item_id, str) or not item_id.strip():
        item_id = f"{normalized_days[0]}-{index + 1}"

    return {
        "id": item_id.strip(),
        "enabled": bool(item.get("enabled", True)),
        "days": normalized_days,
        "time": normalize_time(item.get("time"), "10:00"),
    }


def normalize_room_patch(data: dict[str, Any]) -> dict[str, Any]:
    patch: dict[str, Any] = {}
    if "name" in data and isinstance(data["name"], str) and data["name"].strip():
        patch["name"] = data["name"].strip()
    if "enabled" in data:
        patch["enabled"] = bool(data["enabled"])
    if "frequency_days" in data:
        patch["frequency_days"] = max(1, int(data["frequency_days"]))
    if "cleaning_mode" in data and data["cleaning_mode"] in CLEANING_MODES:
        patch["cleaning_mode"] = data["cleaning_mode"]
    if "repeats" in data:
        patch["repeats"] = min(4, max(1, int(data["repeats"])))
    if "suction_level" in data:
        patch["suction_level"] = min(3, max(0, int(data["suction_level"])))
    if "water_volume" in data:
        patch["water_volume"] = min(5, max(1, int(data["water_volume"])))
    if "last_cleaned" in data:
        patch["last_cleaned"] = data["last_cleaned"] if data["last_cleaned"] else None
    if "skipped_date" in data:
        patch["skipped_date"] = data["skipped_date"] if data["skipped_date"] else None
    return patch


def normalize_time(value: Any, fallback: str) -> str:
    if isinstance(value, time):
        return value.strftime("%H:%M")
    if isinstance(value, str):
        try:
            hour, minute = value.split(":", 1)
            parsed = time(hour=int(hour), minute=int(minute[:2]))
            return parsed.strftime("%H:%M")
        except (TypeError, ValueError):
            return fallback
    return fallback


def parse_datetime(value: Any) -> datetime | None:
    if not isinstance(value, str) or not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except ValueError:
        return None


def room_due_date(room: dict[str, Any], today: date) -> date:
    last_cleaned = parse_datetime(room.get("last_cleaned"))
    if last_cleaned is None:
        return today
    return last_cleaned.date() + timedelta(days=int(room["frequency_days"]))


def due_room_ids(options: dict[str, Any], now: datetime) -> list[str]:
    today = now.date()
    return [
        room_id
        for room_id, room in options[CONF_ROOMS].items()
        if room.get("enabled", True) and room_due_date(room, today) <= today
        and room.get("skipped_date") != today.isoformat()
    ]


def schedule_datetime(day: date, schedule_item: dict[str, Any], tzinfo) -> datetime:
    hour, minute = schedule_item["time"].split(":", 1)
    return datetime.combine(
        day,
        time(hour=int(hour), minute=int(minute[:2])),
        tzinfo=tzinfo,
    )


def next_schedule_after(options: dict[str, Any], after: datetime) -> datetime | None:
    enabled_items = [
        item
        for item in options.get(CONF_SCHEDULE, [])
        if item.get("enabled", True)
    ]
    if not options.get(CONF_ENABLED, False) or not enabled_items:
        return None

    candidates: list[datetime] = []
    for offset in range(8):
        day = after.date() + timedelta(days=offset)
        weekday = WEEKDAYS[day.weekday()]
        for item in enabled_items:
            if weekday not in item.get("days", []):
                continue
            candidate = schedule_datetime(day, item, after.tzinfo)
            if candidate > after:
                candidates.append(candidate)

    return min(candidates) if candidates else None

def build_task_payload(task: dict[str, Any]) -> dict[str, Any]:
    cleaning_mode = str(task["cleaning_mode"])
    return {
        "segment_ids": [str(task["segment_id"])],
        "iterations": 1 if cleaning_mode == "mop" else int(task["repeats"]),
        "mode_preset": VALETUDO_MODE_PRESETS[cleaning_mode],
        "fan_preset": VALETUDO_FAN_PRESETS[int(task["suction_level"])],
        "water_preset": VALETUDO_WATER_PRESETS[int(task["water_volume"])],
    }


def build_task_title(task: dict[str, Any]) -> str:
    return f"{task['room_name']} · {TASK_MODE_LABELS[str(task['cleaning_mode'])]}"


def build_run_tasks(
    rooms: list[dict[str, Any]], mop_after_vacuum_strategy: str
) -> list[dict[str, Any]]:
    immediate_tasks: list[dict[str, Any]] = []
    deferred_mop_tasks: list[dict[str, Any]] = []

    for room in rooms:
        room_id = str(room["id"])
        base_task = {
            "room_id": room_id,
            "room_name": room["name"],
            "segment_id": int(room["segment_id"]),
            "repeats": int(room["repeats"]),
            "suction_level": int(room["suction_level"]),
            "water_volume": int(room["water_volume"]),
        }
        if room["cleaning_mode"] != "mop_after_vacuum":
            task = {
                **base_task,
                "task_id": f"{room_id}:{room['cleaning_mode']}",
                "cleaning_mode": str(room["cleaning_mode"]),
                "finalize_room": True,
            }
            immediate_tasks.append({**task, "title": build_task_title(task)})
            continue

        vacuum_task = {
            **base_task,
            "task_id": f"{room_id}:vacuum",
            "cleaning_mode": "vacuum",
            "finalize_room": False,
        }
        mop_task = {
            **base_task,
            "task_id": f"{room_id}:mop",
            "cleaning_mode": "mop",
            "repeats": 1,
            "finalize_room": True,
        }
        immediate_tasks.append({**vacuum_task, "title": build_task_title(vacuum_task)})
        if mop_after_vacuum_strategy == "after_all":
            deferred_mop_tasks.append({**mop_task, "title": build_task_title(mop_task)})
        else:
            immediate_tasks.append({**mop_task, "title": build_task_title(mop_task)})

    return immediate_tasks + deferred_mop_tasks


def build_active_run(
    tasks: list[dict[str, Any]],
    *,
    source: str,
    requested_room_ids: list[str],
    started: str,
) -> dict[str, Any]:
    timeline_items = []
    for index, task in enumerate(tasks):
        item = deepcopy(task)
        item.update(
            {
                "status": "pending",
                "created_order": index,
                "deferred_count": 0,
                "started_at": None,
                "finished_at": None,
                "skip_reason": None,
            }
        )
        timeline_items.append(item)

    return {
        "source": source,
        "started": started,
        "status": "running",
        "requested_room_ids": list(requested_room_ids),
        "timeline_items": timeline_items,
        "current_task_id": None,
        "completed_room_ids": [],
        "last_state": None,
    }


def count_room_success_tasks(
    timeline_items: list[dict[str, Any]], room_id: str
) -> tuple[int, int]:
    relevant = [
        item
        for item in timeline_items
        if str(item.get("room_id")) == room_id
    ]
    successful = [
        item
        for item in relevant
        if item.get("status") == "done"
    ]
    return len(successful), len(relevant)


def room_is_fully_completed(
    timeline_items: list[dict[str, Any]], room_id: str
) -> bool:
    successful, total = count_room_success_tasks(timeline_items, room_id)
    return total > 0 and successful == total
