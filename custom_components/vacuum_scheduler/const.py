from __future__ import annotations

from typing import Final

DOMAIN: Final = "vacuum_scheduler"

CONF_VACUUM_ENTITY: Final = "vacuum_entity"
CONF_VALETUDO_ROBOT_ID: Final = "valetudo_robot_id"
CONF_ENABLED: Final = "enabled"
CONF_SCHEDULE: Final = "schedule"
CONF_ROOMS: Final = "rooms"
CONF_FAVORITES: Final = "favorites"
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

MIN_FREQUENCY_DAYS: Final = 1
MAX_FREQUENCY_DAYS: Final = 3650
MIN_REPEATS: Final = 1
MAX_REPEATS: Final = 4
MIN_SUCTION_LEVEL: Final = 0
MAX_SUCTION_LEVEL: Final = 3
MIN_WATER_VOLUME: Final = 1
MAX_WATER_VOLUME: Final = 5
MIN_MOP_PASSES: Final = 1
MAX_MOP_PASSES: Final = 2

CLEANING_MODES: Final = frozenset(
    {
        "vacuum",
        "mop",
        "vacuum_mop",
        "mop_after_vacuum",
    }
)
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

SERVICE_CLEAN_DUE_ROOMS: Final = "clean_due_rooms"
SERVICE_CLEAN_ROOMS: Final = "clean_rooms"
SERVICE_DISMISS_TODAY: Final = "dismiss_today"
SERVICE_MARK_ROOM_CLEAN: Final = "mark_room_clean"
SERVICE_UPDATE_ROOM_CONFIG: Final = "update_room_config"
