"""Pure transitions for one observation. The scheduler owns I/O and the run lock."""

from dataclasses import dataclass
from enum import StrEnum

from .const import BAD_STATES, DOCKED_STATES

READY = DOCKED_STATES | {"idle"}
RECOVERABLE = {"paused", "error", "errored"}
PAUSED = {"paused", "paused_at_home"}


class Effect(StrEnum):
    WAIT = "wait"
    START = "start"
    RESTART = "restart"
    COMPLETE_STEP = "complete_step"
    COMPLETE_RUN = "complete_run"
    REQUEUE = "requeue"


@dataclass(frozen=True, slots=True)
class Observation:
    state: str
    error: str | None
    battery: str | None
    resumed: bool = False

    @property
    def charged(self) -> bool:
        try:
            return float(self.battery or "") == 100
        except ValueError:
            return False


@dataclass(frozen=True, slots=True)
class Transition:
    effect: Effect = Effect.WAIT
    status: str | None = None
    error: str | None = None
    confirmed: bool | None = None


def available_actions(status: str, state: str) -> list[str]:
    actions = ["cancel"]
    if status in {"pause_requested", "resume_requested"}:
        return actions
    if status == "home_requested" and state not in RECOVERABLE:
        return actions
    if status != "paused_at_home" and not (
        status == "waiting_for_charge" and state in DOCKED_STATES
    ):
        actions.append("home")
    if status != "waiting_for_charge" and (status in PAUSED or state in RECOVERABLE):
        actions.append("resume")
    else:
        actions.append("pause")
    return actions


def reconcile(
    status: str,
    robot: Observation,
    *,
    current: bool,
    pending: bool,
    confirmed: bool,
    grace_elapsed: bool,
    waiting_for_dock: bool,
    delay_elapsed: bool,
    pause_expired: bool,
) -> Transition:
    state = robot.state
    docked = state in DOCKED_STATES
    if not current and not pending:
        if waiting_for_dock and not docked:
            return Transition()
        return Transition(Effect.COMPLETE_RUN)

    if status == "home_requested":
        if docked:
            return Transition(status="paused_at_home")
        if state in {"error", "errored"}:
            return Transition(error="home_failed")
        return Transition()

    if status == "waiting_for_charge":
        if not docked:
            return Transition()
        if robot.battery in {None, "unknown", "unavailable"} or robot.error in {
            None,
            "unknown",
            "unavailable",
        }:
            return Transition(error="charge_sensors_unavailable")
        if robot.charged and robot.error == "No error":
            return Transition(Effect.START, "running")
        return Transition()

    if current and status in {"paused", "pause_requested"}:
        if status == "paused" and robot.resumed:
            return Transition(Effect.RESTART)
        if state == "paused":
            return Transition(status="paused")
        if status == "pause_requested" and state in {"error", "errored"}:
            return Transition(status="paused", error="pause_failed")
        if status == "pause_requested" and state == "cleaning" and pause_expired:
            return Transition(status="running", error="pause_failed", confirmed=True)
        if state == "returning" or state in READY:
            if (
                status == "pause_requested"
                and confirmed
                and robot.error != "Low battery"
                and (docked or state == "returning")
            ):
                return Transition(Effect.COMPLETE_STEP, "paused")
            return Transition(Effect.REQUEUE, stopped_status(state))
        return Transition()

    if status in PAUSED or status == "pause_requested":
        return Transition()

    if current:
        if robot.error == "Low battery":
            return Transition(Effect.REQUEUE, "waiting_for_charge")
        if state in {"error", "errored"}:
            return Transition(
                status="running", error="step_interrupted", confirmed=False
            )
        if state in BAD_STATES:
            return Transition(error="vacuum_unavailable")
        if state == "paused":
            return Transition(status="paused")
        if state == "cleaning":
            stable = status != "resume_requested" or (confirmed and grace_elapsed)
            return Transition(status="running" if stable else status, confirmed=True)
        if (
            confirmed
            and (docked or state == "returning")
            and (status != "resume_requested" or grace_elapsed)
        ):
            return Transition(Effect.COMPLETE_STEP, "running")
        if state == "returning" or (state in READY and grace_elapsed):
            return Transition(
                Effect.REQUEUE, stopped_status(state), "start_unconfirmed"
            )
        return Transition()

    if state in BAD_STATES:
        return Transition(
            error="vacuum_error"
            if state in {"error", "errored"}
            else "vacuum_unavailable"
        )
    if (waiting_for_dock and not docked) or not delay_elapsed:
        return Transition()
    if state in READY:
        return Transition(Effect.START, "running")
    return Transition()


def stopped_status(state: str) -> str:
    if state in DOCKED_STATES:
        return "paused_at_home"
    return "home_requested" if state == "returning" else "paused"
