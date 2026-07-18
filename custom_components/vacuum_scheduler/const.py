from __future__ import annotations

from typing import Final

DOMAIN: Final = "vacuum_scheduler"

CONF_VACUUM_ENTITY: Final = "vacuum_entity"
CONF_VALETUDO_ROBOT_ID: Final = "valetudo_robot_id"
CONF_ENABLED: Final = "enabled"
CONF_SCHEDULE: Final = "schedule"
CONF_ROOMS: Final = "rooms"
CONF_ROOM_ORDER: Final = "room_order"
CONF_MISSED_RUN_GRACE_MINUTES: Final = "missed_run_grace_minutes"
CONF_MOP_AFTER_VACUUM_STRATEGY: Final = "mop_after_vacuum_strategy"

DEFAULT_FREQUENCY_DAYS: Final = 7
DEFAULT_REPEATS: Final = 1
DEFAULT_CLEANING_MODE: Final = "vacuum_mop"
DEFAULT_SUCTION_LEVEL: Final = 2
DEFAULT_WATER_VOLUME: Final = 2
DEFAULT_MOP_PASSES: Final = 1
DEFAULT_MISSED_RUN_GRACE_MINUTES: Final = 180
DEFAULT_MOP_AFTER_VACUUM_STRATEGY: Final = "per_room"

CLEANING_MODES: Final = {
    "vacuum": 0,
    "mop": 1,
    "vacuum_mop": 2,
    "mop_after_vacuum": 3,
}
MOP_AFTER_VACUUM_STRATEGIES: Final = {
    "per_room",
    "after_all",
}

DOCKED_STATES: Final = {"docked", "charging"}
BUSY_STATES: Final = {"cleaning", "paused", "returning"}
BAD_STATES: Final = {"unavailable", "unknown", "error", "errored"}

DEFAULT_SCHEDULE: Final = []

WEEKDAYS: Final = (
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
)

DEFAULT_ROOMS: Final = {
    "3": {"name": "Вітальня", "segment_id": 3},
    "6": {"name": "Кухня", "segment_id": 6},
    "9": {"name": "Ванна кімната", "segment_id": 9},
    "10": {"name": "Коридор", "segment_id": 10},
    "11": {"name": "Робоча кімната", "segment_id": 11},
    "16": {"name": "Зал", "segment_id": 16},
    "18": {"name": "Спальня", "segment_id": 18},
}

SERVICE_CLEAN_DUE_ROOMS: Final = "clean_due_rooms"
SERVICE_CLEAN_ROOMS: Final = "clean_rooms"
SERVICE_DISMISS_TODAY: Final = "dismiss_today"
SERVICE_MARK_ROOM_CLEAN: Final = "mark_room_clean"
SERVICE_UPDATE_ROOM_CONFIG: Final = "update_room_config"
SERVICE_DEBUG_APPLY_ROOM_CONFIG: Final = "debug_apply_room_config"
