from __future__ import annotations

from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import (
    DOMAIN,
    SERVICE_CLEAN_DUE_ROOMS,
    SERVICE_CLEAN_ROOMS,
    SERVICE_DEBUG_APPLY_ROOM_CONFIG,
    SERVICE_DISMISS_TODAY,
    SERVICE_MARK_ROOM_CLEAN,
    SERVICE_UPDATE_ROOM_CONFIG,
)
from .scheduler import VacuumScheduler

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = ["sensor"]
CARD_FILE = "vacuum-scheduler-card.js"
CARD_URL = f"/{DOMAIN}/{CARD_FILE}"

VACUUM_PLAN_STEP_SCHEMA = vol.Schema(
    {
        vol.Required("room_id"): str,
        vol.Required("kind"): "vacuum",
        vol.Required("iterations"): vol.All(int, vol.Range(min=1, max=4)),
        vol.Required("suction_level"): vol.All(int, vol.Range(min=0, max=3)),
    },
    extra=vol.PREVENT_EXTRA,
)
MOP_PLAN_STEP_SCHEMA = vol.Schema(
    {
        vol.Required("room_id"): str,
        vol.Required("kind"): "mop",
        vol.Required("water_volume"): vol.All(int, vol.Range(min=1, max=5)),
    },
    extra=vol.PREVENT_EXTRA,
)
PLAN_STEP_SCHEMA = vol.Any(VACUUM_PLAN_STEP_SCHEMA, MOP_PLAN_STEP_SCHEMA)
PLAN_STEPS_SCHEMA = vol.All([PLAN_STEP_SCHEMA], vol.Length(min=1))
RUN_SOURCE_SCHEMA = vol.In({"scheduled", "due", "custom"})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Load one card module for all scheduler entries."""
    integration = await async_get_integration(hass, DOMAIN)
    card = Path(__file__).parent / "www" / CARD_FILE
    await hass.http.async_register_static_paths([StaticPathConfig(CARD_URL, str(card))])
    frontend.add_extra_js_url(hass, f"{CARD_URL}?v={integration.version}")
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    scheduler = VacuumScheduler(hass, entry)
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = scheduler
    await scheduler.async_start()
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    _register_services(hass)
    _register_websocket(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    scheduler: VacuumScheduler | None = hass.data.get(DOMAIN, {}).pop(entry.entry_id, None)
    if scheduler:
        await scheduler.async_stop()
    return unload_ok


def _get_schedulers(hass: HomeAssistant) -> dict[str, VacuumScheduler]:
    return {
        entry_id: scheduler
        for entry_id, scheduler in hass.data.get(DOMAIN, {}).items()
        if isinstance(scheduler, VacuumScheduler)
    }


def _get_scheduler(
    hass: HomeAssistant,
    scheduler_id: str | None = None,
    *,
    require_unique: bool = False,
) -> VacuumScheduler:
    schedulers = _get_schedulers(hass)
    if scheduler_id is not None:
        scheduler = schedulers.get(scheduler_id)
        if not isinstance(scheduler, VacuumScheduler):
            raise ValueError("Vacuum Scheduler is not configured")
        return scheduler

    if len(schedulers) == 1:
        return next(iter(schedulers.values()))
    if not schedulers:
        raise ValueError("Vacuum Scheduler is not configured")
    if not require_unique:
        return next(iter(schedulers.values()))
    raise ValueError("Multiple vacuum schedulers are configured. Pass scheduler_id.")


def _get_scheduler_payload(
    msg: dict[str, Any], key: str = "scheduler_id"
) -> str | None:
    value = msg.get(key)
    return str(value) if isinstance(value, str) and value else None


def _format_scheduler_info(scheduler: VacuumScheduler) -> dict[str, Any]:
    return {
        "scheduler_id": scheduler.entry.entry_id,
        "title": scheduler.entry.title,
        "vacuum_entity": scheduler.vacuum_entity,
    }


def _list_schedulers(hass: HomeAssistant) -> list[dict[str, Any]]:
    return [_format_scheduler_info(scheduler) for scheduler in _get_schedulers(hass).values()]


def _register_services(hass: HomeAssistant) -> None:
    if hass.services.has_service(DOMAIN, SERVICE_CLEAN_DUE_ROOMS):
        return

    async def clean_due(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_clean_due_rooms(dry_run=bool(call.data.get("dry_run", False)))

    async def clean_rooms(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_clean_rooms(
            [str(room_id) for room_id in call.data["room_ids"]],
            dry_run=bool(call.data.get("dry_run", False)),
        )

    async def dismiss_today(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_dismiss_today()

    async def mark_room_clean(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_mark_rooms_clean([str(room_id) for room_id in call.data["room_ids"]])

    async def update_room_config(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_update_room(str(call.data["room_id"]), dict(call.data["config"]))

    async def debug_apply_room_config(call: ServiceCall) -> None:
        await _get_scheduler(
            hass,
            _get_scheduler_payload(call.data),
            require_unique=True,
        ).async_debug_apply_room_config(str(call.data["room_id"]))

    shared_fields = {
        vol.Optional("scheduler_id"): str,
    }
    hass.services.async_register(
        DOMAIN,
        SERVICE_CLEAN_DUE_ROOMS,
        clean_due,
        schema=vol.Schema(
            {**shared_fields, vol.Optional("dry_run", default=False): cv.boolean},
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_CLEAN_ROOMS,
        clean_rooms,
        schema=vol.Schema(
            {
                **shared_fields,
                vol.Required("room_ids"): cv.ensure_list,
                vol.Optional("dry_run", default=False): cv.boolean,
            },
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DISMISS_TODAY,
        dismiss_today,
        schema=vol.Schema(shared_fields),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_MARK_ROOM_CLEAN,
        mark_room_clean,
        schema=vol.Schema({**shared_fields, vol.Required("room_ids"): cv.ensure_list}),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_UPDATE_ROOM_CONFIG,
        update_room_config,
        schema=vol.Schema(
            {
                **shared_fields,
                vol.Required("room_id"): str,
                vol.Required("config"): dict,
            },
        ),
    )
    hass.services.async_register(
        DOMAIN,
        SERVICE_DEBUG_APPLY_ROOM_CONFIG,
        debug_apply_room_config,
        schema=vol.Schema({**shared_fields, vol.Required("room_id"): str}),
    )


@callback
def _register_websocket(hass: HomeAssistant) -> None:
    if hass.data.setdefault(DOMAIN, {}).get("_ws_registered"):
        return
    hass.data[DOMAIN]["_ws_registered"] = True

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/list"})
    @websocket_api.async_response
    async def ws_list(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        connection.send_result(msg["id"], _list_schedulers(hass))

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/get_state", vol.Optional("scheduler_id"): str})
    @websocket_api.async_response
    async def ws_get_state(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        connection.send_result(
            msg["id"],
            _get_scheduler(
                hass,
                _get_scheduler_payload(msg),
                require_unique=True,
            ).serialize_state(),
        )

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/update_global", vol.Optional("scheduler_id"): str, vol.Required("config"): dict})
    @websocket_api.async_response
    async def ws_update_global(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        try:
            await scheduler.async_update_global(msg["config"])
        except ValueError as err:
            connection.send_error(msg["id"], "invalid_config", str(err))
            return
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/update_room", vol.Optional("scheduler_id"): str, vol.Required("room_id"): str, vol.Required("config"): dict})
    @websocket_api.async_response
    async def ws_update_room(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_update_room(msg["room_id"], msg["config"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/clean_due", vol.Optional("scheduler_id"): str, vol.Optional("dry_run", default=False): bool})
    @websocket_api.async_response
    async def ws_clean_due(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_clean_due_rooms(dry_run=msg["dry_run"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/clean_rooms", vol.Optional("scheduler_id"): str, vol.Required("room_ids"): list, vol.Optional("dry_run", default=False): bool})
    @websocket_api.async_response
    async def ws_clean_rooms(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_clean_rooms(msg["room_ids"], dry_run=msg["dry_run"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/dismiss_today", vol.Optional("scheduler_id"): str})
    @websocket_api.async_response
    async def ws_dismiss_today(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_dismiss_today()
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/mark_room_clean", vol.Optional("scheduler_id"): str, vol.Required("room_ids"): list})
    @websocket_api.async_response
    async def ws_mark_room_clean(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_mark_rooms_clean(msg["room_ids"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/skip_rooms_today", vol.Optional("scheduler_id"): str, vol.Required("room_ids"): list})
    @websocket_api.async_response
    async def ws_skip_rooms_today(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_skip_rooms_today(msg["room_ids"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/debug_apply_room_config", vol.Optional("scheduler_id"): str, vol.Required("room_id"): str})
    @websocket_api.async_response
    async def ws_debug_apply_room_config(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_debug_apply_room_config(msg["room_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/preview_plan",
            vol.Optional("scheduler_id"): str,
            vol.Required("room_ids"): [str],
        }
    )
    @websocket_api.async_response
    async def ws_preview_plan(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        steps = await _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        ).async_preview_plan(msg["room_ids"])
        connection.send_result(msg["id"], steps)

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/start_plan",
            vol.Optional("scheduler_id"): str,
            vol.Required("source"): RUN_SOURCE_SCHEMA,
            vol.Required("steps"): PLAN_STEPS_SCHEMA,
        }
    )
    @websocket_api.async_response
    async def ws_start_plan(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        result = await scheduler.async_start_plan(msg["source"], msg["steps"])
        if not result["started"]:
            raise ValueError(f"Could not start plan: {result['reason']}")
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/append_steps",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
            vol.Required("steps"): PLAN_STEPS_SCHEMA,
        }
    )
    @websocket_api.async_response
    async def ws_append_steps(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_append_steps(msg["run_id"], msg["steps"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/reorder_pending_steps",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
            vol.Required("step_ids"): [str],
        }
    )
    @websocket_api.async_response
    async def ws_reorder_pending_steps(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_reorder_pending_steps(msg["run_id"], msg["step_ids"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/remove_pending_step",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
            vol.Required("step_id"): str,
        }
    )
    @websocket_api.async_response
    async def ws_remove_pending_step(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_remove_pending_step(msg["run_id"], msg["step_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/skip_current_step",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
            vol.Required("step_id"): str,
        }
    )
    @websocket_api.async_response
    async def ws_skip_current_step(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_finish_current_step(
            msg["run_id"], msg["step_id"], "skipped"
        )
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/mark_current_step_done",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
            vol.Required("step_id"): str,
        }
    )
    @websocket_api.async_response
    async def ws_mark_current_step_done(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_finish_current_step(
            msg["run_id"], msg["step_id"], "done"
        )
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "vacuum_scheduler/send_home",
            vol.Optional("scheduler_id"): str,
            vol.Required("run_id"): str,
        }
    )
    @websocket_api.async_response
    async def ws_send_home(
        hass: HomeAssistant,
        connection: websocket_api.ActiveConnection,
        msg: dict[str, Any],
    ) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_send_home(msg["run_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/pause_run", vol.Optional("scheduler_id"): str, vol.Required("run_id"): str})
    @websocket_api.async_response
    async def ws_pause_run(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_pause_active_run(msg["run_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/resume_run", vol.Optional("scheduler_id"): str, vol.Required("run_id"): str})
    @websocket_api.async_response
    async def ws_resume_run(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_resume_active_run(msg["run_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    @websocket_api.websocket_command({vol.Required("type"): "vacuum_scheduler/cancel_run", vol.Optional("scheduler_id"): str, vol.Required("run_id"): str})
    @websocket_api.async_response
    async def ws_cancel_run(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
        scheduler = _get_scheduler(
            hass,
            _get_scheduler_payload(msg),
            require_unique=True,
        )
        await scheduler.async_cancel_active_run(msg["run_id"])
        connection.send_result(msg["id"], scheduler.serialize_state())

    websocket_api.async_register_command(hass, ws_list)
    websocket_api.async_register_command(hass, ws_get_state)
    websocket_api.async_register_command(hass, ws_update_global)
    websocket_api.async_register_command(hass, ws_update_room)
    websocket_api.async_register_command(hass, ws_clean_due)
    websocket_api.async_register_command(hass, ws_clean_rooms)
    websocket_api.async_register_command(hass, ws_dismiss_today)
    websocket_api.async_register_command(hass, ws_mark_room_clean)
    websocket_api.async_register_command(hass, ws_skip_rooms_today)
    websocket_api.async_register_command(hass, ws_debug_apply_room_config)
    websocket_api.async_register_command(hass, ws_preview_plan)
    websocket_api.async_register_command(hass, ws_start_plan)
    websocket_api.async_register_command(hass, ws_append_steps)
    websocket_api.async_register_command(hass, ws_reorder_pending_steps)
    websocket_api.async_register_command(hass, ws_remove_pending_step)
    websocket_api.async_register_command(hass, ws_skip_current_step)
    websocket_api.async_register_command(hass, ws_mark_current_step_done)
    websocket_api.async_register_command(hass, ws_send_home)
    websocket_api.async_register_command(hass, ws_pause_run)
    websocket_api.async_register_command(hass, ws_resume_run)
    websocket_api.async_register_command(hass, ws_cancel_run)
