from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any, Literal, NotRequired, TypedDict

import voluptuous as vol

from .const import (
    CLEANING_MODES,
    CONF_ENABLED,
    CONF_FAVORITES,
    CONF_MISSED_RUN_GRACE_MINUTES,
    CONF_MOP_AFTER_VACUUM_STRATEGY,
    CONF_ROOM_ORDER,
    CONF_ROOMS,
    CONF_SCHEDULE,
    DEFAULT_CLEANING_MODE,
    DEFAULT_FREQUENCY_DAYS,
    DEFAULT_MISSED_RUN_GRACE_MINUTES,
    DEFAULT_MOP_AFTER_VACUUM_STRATEGY,
    DEFAULT_MOP_PASSES,
    DEFAULT_REPEATS,
    DEFAULT_SCHEDULE,
    DEFAULT_SUCTION_LEVEL,
    DEFAULT_WATER_VOLUME,
    MAX_FREQUENCY_DAYS,
    MAX_MOP_PASSES,
    MAX_REPEATS,
    MAX_SUCTION_LEVEL,
    MAX_WATER_VOLUME,
    MIN_FREQUENCY_DAYS,
    MIN_MOP_PASSES,
    MIN_REPEATS,
    MIN_SUCTION_LEVEL,
    MIN_WATER_VOLUME,
    MOP_AFTER_VACUUM_STRATEGIES,
    WEEKDAYS,
)
from .errors import SchedulerError

CleaningMode = Literal["vacuum", "mop", "vacuum_mop", "mop_after_vacuum"]
MopAfterVacuumStrategy = Literal["per_room", "after_all"]
RunSource = Literal["scheduled", "due", "custom"]
RunStatus = Literal[
    "waiting_for_charge",
    "running",
    "pause_requested",
    "paused",
    "resume_requested",
    "home_requested",
    "paused_at_home",
]
StepStatus = Literal["pending", "running", "done", "skipped", "cancelled", "failed"]


class RoomConfig(TypedDict):
    id: str
    name: str
    segment_id: int
    enabled: bool
    frequency_days: int
    cleaning_mode: str
    repeats: int
    suction_level: int
    water_volume: int
    mop_passes: int
    last_cleaned: str | None
    skipped_date: str | None


class ScheduleItem(TypedDict):
    id: str
    enabled: bool
    days: list[str]
    time: str


class VacuumPlanStep(TypedDict):
    room_id: str
    kind: Literal["vacuum"]
    iterations: int
    suction_level: int


class MopPlanStep(TypedDict):
    room_id: str
    kind: Literal["mop"]
    water_volume: int


PlanStep = VacuumPlanStep | MopPlanStep


class RunStep(TypedDict, total=False):
    step_id: str
    room_id: str
    kind: Literal["vacuum", "mop"]
    iterations: int
    suction_level: int
    water_volume: int
    room_name: str
    segment_id: int
    status: str
    started_at: str | None
    finished_at: str | None
    cleaning_confirmed: bool


class ActiveRun(TypedDict):
    run_id: str
    source: str
    started_at: str
    status: str
    current_step_id: str | None
    steps: list[RunStep]
    next_step_not_before: str | None
    pause_requested_at: NotRequired[str | None]
    waiting_for_dock: NotRequired[bool]


class FavoriteReference(TypedDict):
    id: str
    revision: int


class Favorite(TypedDict):
    id: str
    revision: int
    name: str
    steps: list[PlanStep]


class SchedulerOptions(TypedDict):
    enabled: bool
    schedule: list[ScheduleItem]
    missed_run_grace_minutes: int
    mop_after_vacuum_strategy: str
    rooms: dict[str, RoomConfig]
    room_order: list[str]
    favorites: list[Favorite]
    dismissed_dates: list[str]


VALETUDO_MODE_PRESETS = {"vacuum": "vacuum", "mop": "mop"}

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


ROOM_PATCH = vol.Schema(
    {
        vol.Optional("name"): vol.All(str, str.strip, vol.Length(min=1)),
        vol.Optional("enabled"): bool,
        vol.Optional("frequency_days"): vol.All(
            int, vol.Range(min=MIN_FREQUENCY_DAYS, max=MAX_FREQUENCY_DAYS)
        ),
        vol.Optional("cleaning_mode"): vol.In(CLEANING_MODES),
        vol.Optional("repeats"): vol.All(
            int, vol.Range(min=MIN_REPEATS, max=MAX_REPEATS)
        ),
        vol.Optional("suction_level"): vol.All(
            int, vol.Range(min=MIN_SUCTION_LEVEL, max=MAX_SUCTION_LEVEL)
        ),
        vol.Optional("water_volume"): vol.All(
            int, vol.Range(min=MIN_WATER_VOLUME, max=MAX_WATER_VOLUME)
        ),
        vol.Optional("mop_passes"): vol.All(
            int, vol.Range(min=MIN_MOP_PASSES, max=MAX_MOP_PASSES)
        ),
    }
)

GLOBAL_PATCH = vol.Schema(
    {
        vol.Optional(CONF_ENABLED): bool,
        vol.Optional(CONF_MISSED_RUN_GRACE_MINUTES): vol.All(int, vol.Range(min=0)),
        vol.Optional(CONF_MOP_AFTER_VACUUM_STRATEGY): vol.In(
            MOP_AFTER_VACUUM_STRATEGIES
        ),
        vol.Optional(CONF_ROOM_ORDER): [str],
        vol.Optional(CONF_SCHEDULE): [dict],
    }
)


def default_room_config(room_id: str, name: str, segment_id: int) -> RoomConfig:
    return {
        "id": room_id,
        "name": name,
        "segment_id": segment_id,
        "enabled": True,
        "frequency_days": DEFAULT_FREQUENCY_DAYS,
        "cleaning_mode": DEFAULT_CLEANING_MODE,
        "repeats": DEFAULT_REPEATS,
        "suction_level": DEFAULT_SUCTION_LEVEL,
        "water_volume": DEFAULT_WATER_VOLUME,
        "mop_passes": DEFAULT_MOP_PASSES,
        "last_cleaned": None,
        "skipped_date": None,
    }


def default_options() -> SchedulerOptions:
    return {
        CONF_ENABLED: False,
        CONF_SCHEDULE: list(DEFAULT_SCHEDULE),
        CONF_MISSED_RUN_GRACE_MINUTES: DEFAULT_MISSED_RUN_GRACE_MINUTES,
        CONF_MOP_AFTER_VACUUM_STRATEGY: DEFAULT_MOP_AFTER_VACUUM_STRATEGY,
        CONF_ROOMS: {},
        CONF_ROOM_ORDER: [],
        CONF_FAVORITES: [],
        "dismissed_dates": [],
    }


def normalize_options(options: dict[str, Any] | None) -> SchedulerOptions:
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
        for raw_room_id, value in rooms.items():
            if not isinstance(value, dict):
                continue
            room_id = str(raw_room_id)
            name = value.get("name")
            segment_id = value.get("segment_id")
            if not isinstance(name, str) or not name.strip():
                continue
            try:
                normalized_segment_id = int(segment_id)
            except (TypeError, ValueError):
                continue
            room = default_room_config(
                room_id,
                name.strip(),
                normalized_segment_id,
            )
            room.update(normalize_room_patch(value))
            normalized[CONF_ROOMS][room_id] = room

    normalized[CONF_ROOM_ORDER] = normalize_room_order(
        options.get(CONF_ROOM_ORDER),
        normalized[CONF_ROOMS],
    )

    # Preserve complete plans across temporary map changes. Starting a plan
    # always revalidates the room IDs against the current map.
    normalized[CONF_FAVORITES] = list(options.get(CONF_FAVORITES, []))

    dismissed_dates = options.get("dismissed_dates")
    if isinstance(dismissed_dates, list):
        normalized["dismissed_dates"] = [
            value for value in dismissed_dates if isinstance(value, str)
        ]

    return normalized


def normalize_schedule(value: Any) -> list[ScheduleItem]:
    if not isinstance(value, list):
        return []

    schedule: list[ScheduleItem] = []
    used_ids: set[str] = set()
    for index, item in enumerate(value):
        normalized = normalize_schedule_item(item, index)
        if normalized["id"] in used_ids:
            normalized["id"] = f"{normalized['id']}-{index + 1}"
        used_ids.add(normalized["id"])
        schedule.append(normalized)
    return schedule


def normalize_schedule_item(value: Any, index: int) -> ScheduleItem:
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


def _clamp(value: Any, low: int, high: int) -> int:
    return min(high, max(low, int(value)))


def normalize_room_patch(data: dict[str, Any]) -> dict[str, Any]:
    patch: dict[str, Any] = {}
    if "name" in data and isinstance(data["name"], str) and data["name"].strip():
        patch["name"] = data["name"].strip()
    if "enabled" in data:
        patch["enabled"] = bool(data["enabled"])
    if "frequency_days" in data:
        patch["frequency_days"] = _clamp(
            data["frequency_days"], MIN_FREQUENCY_DAYS, MAX_FREQUENCY_DAYS
        )
    if "cleaning_mode" in data and data["cleaning_mode"] in CLEANING_MODES:
        patch["cleaning_mode"] = data["cleaning_mode"]
    if "repeats" in data:
        patch["repeats"] = _clamp(data["repeats"], MIN_REPEATS, MAX_REPEATS)
    if "suction_level" in data:
        patch["suction_level"] = _clamp(
            data["suction_level"], MIN_SUCTION_LEVEL, MAX_SUCTION_LEVEL
        )
    if "water_volume" in data:
        patch["water_volume"] = _clamp(
            data["water_volume"], MIN_WATER_VOLUME, MAX_WATER_VOLUME
        )
    if "mop_passes" in data:
        patch["mop_passes"] = _clamp(data["mop_passes"], MIN_MOP_PASSES, MAX_MOP_PASSES)
    if "last_cleaned" in data:
        patch["last_cleaned"] = data["last_cleaned"] if data["last_cleaned"] else None
    if "skipped_date" in data:
        patch["skipped_date"] = data["skipped_date"] if data["skipped_date"] else None
    return patch


def normalize_room_order(value: Any, rooms: dict[str, dict[str, Any]]) -> list[str]:
    configured_room_ids = list(rooms)
    if not isinstance(value, list):
        return configured_room_ids

    room_order: list[str] = []
    for room_id in value:
        normalized_id = str(room_id)
        if normalized_id in rooms and normalized_id not in room_order:
            room_order.append(normalized_id)
    room_order.extend(
        room_id for room_id in configured_room_ids if room_id not in room_order
    )
    return room_order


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
        for room_id in normalize_room_order(
            options.get(CONF_ROOM_ORDER), options[CONF_ROOMS]
        )
        if (room := options[CONF_ROOMS][room_id]).get("enabled", True)
        and room_due_date(room, today) <= today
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
        item for item in options.get(CONF_SCHEDULE, []) if item.get("enabled", True)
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


def compile_plan_steps(
    options: dict[str, Any], room_ids: list[str] | tuple[str, ...]
) -> list[dict[str, Any]]:
    selected_room_ids: list[str] = []
    for room_id in room_ids:
        normalized_id = str(room_id)
        if normalized_id not in options[CONF_ROOMS]:
            raise ValueError(f"Unknown room_id: {normalized_id}")
        if normalized_id not in selected_room_ids:
            selected_room_ids.append(normalized_id)

    ordered_rooms = [
        (room_id, options[CONF_ROOMS][room_id]) for room_id in selected_room_ids
    ]
    immediate_steps: list[dict[str, Any]] = []
    deferred_mop_steps: list[dict[str, Any]] = []
    strategy = options[CONF_MOP_AFTER_VACUUM_STRATEGY]

    for room_id, room in ordered_rooms:
        cleaning_mode = str(room["cleaning_mode"])
        if cleaning_mode in {"vacuum", "vacuum_mop", "mop_after_vacuum"}:
            immediate_steps.append(
                {
                    "room_id": room_id,
                    "kind": "vacuum",
                    "iterations": int(room["repeats"]),
                    "suction_level": int(room["suction_level"]),
                }
            )

        if cleaning_mode not in {"mop", "vacuum_mop", "mop_after_vacuum"}:
            continue
        mop_steps = [
            {
                "room_id": room_id,
                "kind": "mop",
                "water_volume": int(room["water_volume"]),
            }
            for _ in range(int(room["mop_passes"]))
        ]
        if (
            cleaning_mode in {"vacuum_mop", "mop_after_vacuum"}
            and strategy == "after_all"
        ):
            deferred_mop_steps.extend(mop_steps)
        else:
            immediate_steps.extend(mop_steps)

    return immediate_steps + deferred_mop_steps


def strict_integer(value: Any) -> int:
    if type(value) is not int:
        raise vol.Invalid("Expected an integer")
    return value


VACUUM_PLAN_STEP_SCHEMA = vol.Schema(
    {
        vol.Required("room_id"): str,
        vol.Required("kind"): "vacuum",
        vol.Required("iterations"): vol.All(
            strict_integer, vol.Range(min=MIN_REPEATS, max=MAX_REPEATS)
        ),
        vol.Required("suction_level"): vol.All(
            strict_integer, vol.Range(min=MIN_SUCTION_LEVEL, max=MAX_SUCTION_LEVEL)
        ),
    },
    extra=vol.PREVENT_EXTRA,
)
MOP_PLAN_STEP_SCHEMA = vol.Schema(
    {
        vol.Required("room_id"): str,
        vol.Required("kind"): "mop",
        vol.Required("water_volume"): vol.All(
            strict_integer, vol.Range(min=MIN_WATER_VOLUME, max=MAX_WATER_VOLUME)
        ),
    },
    extra=vol.PREVENT_EXTRA,
)
PLAN_STEP_SCHEMA = vol.Any(VACUUM_PLAN_STEP_SCHEMA, MOP_PLAN_STEP_SCHEMA)


def plan_input(step: dict[str, Any]) -> dict[str, Any]:
    keys = (
        VACUUM_PLAN_STEP_SCHEMA.schema
        if step["kind"] == "vacuum"
        else MOP_PLAN_STEP_SCHEMA.schema
    )
    return {str(key): step[str(key)] for key in keys}


def validate_plan_steps(
    steps: list[dict[str, Any]] | tuple[dict[str, Any], ...], rooms: dict[str, Any]
) -> list[dict[str, Any]]:
    normalized = []
    counts = {}
    for step in steps:
        if not isinstance(step, dict):
            raise SchedulerError("invalid_plan", "Invalid plan step")
        room_id = step.get("room_id")
        if not isinstance(room_id, str) or room_id not in rooms:
            raise SchedulerError("unknown_room", f"Unknown room_id: {room_id}")
        try:
            item = PLAN_STEP_SCHEMA(step)
        except vol.Invalid as err:
            raise SchedulerError("invalid_plan", "Invalid plan step") from err
        key = (room_id, item["kind"])
        counts[key] = counts.get(key, 0) + 1
        if counts[key] > (1 if item["kind"] == "vacuum" else 2):
            raise SchedulerError(
                "step_limit",
                "A run allows at most one vacuum and two mop steps per room",
            )
        normalized.append(item)
    return normalized


def build_step_payload(step: dict[str, Any]) -> dict[str, Any]:
    kind = str(step["kind"])
    payload = {
        "segment_ids": [str(step["segment_id"])],
        "iterations": int(step["iterations"]) if kind == "vacuum" else 1,
        "mode_preset": VALETUDO_MODE_PRESETS[kind],
    }
    if kind == "vacuum":
        payload["fan_preset"] = VALETUDO_FAN_PRESETS[int(step["suction_level"])]
    else:
        payload["water_preset"] = VALETUDO_WATER_PRESETS[int(step["water_volume"])]
    return payload


def room_is_fully_completed(steps: list[dict[str, Any]], room_id: str) -> bool:
    room_steps = [step for step in steps if str(step.get("room_id")) == room_id]
    return bool(room_steps) and all(step.get("status") == "done" for step in room_steps)
