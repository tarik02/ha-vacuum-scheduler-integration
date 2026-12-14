"""Scheduling policy, independent of HA timers and vacuum commands."""

from datetime import datetime, timedelta
from enum import StrEnum

import voluptuous as vol

from .const import WEEKDAYS
from .errors import SchedulerError

SCHEDULE = vol.Schema(
    [
        {
            vol.Required("id"): vol.All(str, vol.Length(min=1)),
            vol.Required("days"): vol.All([vol.In(WEEKDAYS)], vol.Length(min=1)),
            vol.Required("time"): vol.Match(r"^(?:[01]\d|2[0-3]):[0-5]\d$"),
            vol.Required("enabled"): bool,
        }
    ]
)


def validate_schedule(value):
    try:
        schedule = SCHEDULE(value)
    except vol.Invalid as err:
        raise SchedulerError(
            "invalid_schedule", "Choose at least one weekday and a valid time."
        ) from err
    if len({item["id"] for item in schedule}) != len(schedule):
        raise SchedulerError("invalid_schedule", "Schedule IDs must be unique.")
    return schedule


class ScheduleDecision(StrEnum):
    WAIT = "wait"
    ADVANCE = "advance"
    EXPIRE = "expire"
    START = "start"


def schedule_decision(
    now: datetime, due: datetime | None, last_run: str | None, grace_minutes: int
) -> ScheduleDecision:
    if due is None or now < due:
        return ScheduleDecision.WAIT
    if due.isoformat() == last_run:
        return ScheduleDecision.ADVANCE
    if now > due + timedelta(minutes=grace_minutes):
        return ScheduleDecision.EXPIRE
    return ScheduleDecision.START
