from __future__ import annotations

from pathlib import Path

import voluptuous as vol
from homeassistant.auth.permissions.const import POLICY_CONTROL, POLICY_READ
from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import HomeAssistantError, Unauthorized, UnknownUser
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.dispatcher import (
    async_dispatcher_connect,
    async_dispatcher_send,
)
from homeassistant.helpers.typing import ConfigType
from homeassistant.loader import async_get_integration

from .const import (
    DOMAIN,
    SERVICE_CLEAN_DUE_ROOMS,
    SERVICE_CLEAN_ROOMS,
    SERVICE_DISMISS_TODAY,
    SERVICE_MARK_ROOM_CLEAN,
    SERVICE_UPDATE_ROOM_CONFIG,
)
from .errors import SchedulerError
from .model import ROOM_PATCH
from .scheduler import SIGNAL_CHANGED, VacuumScheduler, scheduler_store

CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
PLATFORMS = ["sensor"]
CARD_FILE = "vacuum-scheduler-card.js"
CARD_URL = f"/{DOMAIN}/{CARD_FILE}"


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Load one card module for all scheduler entries."""
    hass.data[DOMAIN] = {}
    _register_services(hass)
    _register_websocket(hass)
    integration = await async_get_integration(hass, DOMAIN)
    card = Path(__file__).parent / "www" / CARD_FILE
    await hass.http.async_register_static_paths([StaticPathConfig(CARD_URL, str(card))])
    frontend.add_extra_js_url(hass, f"{CARD_URL}?v={integration.version}")
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    scheduler = VacuumScheduler(hass, entry)
    await scheduler.async_start()
    hass.data[DOMAIN][entry.entry_id] = scheduler
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    async_dispatcher_send(hass, SIGNAL_CHANGED)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        scheduler = hass.data[DOMAIN].pop(entry.entry_id)
        await scheduler.async_stop()
        async_dispatcher_send(hass, SIGNAL_CHANGED)
    return unload_ok


async def async_remove_entry(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await scheduler_store(hass, entry).async_remove()


def _get_scheduler(
    hass: HomeAssistant, scheduler_id: str | None = None
) -> VacuumScheduler:
    schedulers = hass.data[DOMAIN]
    if scheduler_id is None and len(schedulers) == 1:
        return next(iter(schedulers.values()))
    if scheduler_id not in schedulers:
        raise SchedulerError(
            "scheduler_unavailable", "Select an available vacuum scheduler."
        )
    return schedulers[scheduler_id]


def _register_services(hass: HomeAssistant) -> None:

    async def target(call: ServiceCall) -> VacuumScheduler:
        scheduler = _get_scheduler(hass, call.data.get("scheduler_id"))
        if user_id := call.context.user_id:
            user = await hass.auth.async_get_user(user_id)
            if user is None:
                raise UnknownUser(context=call.context)
            if not user.permissions.check_entity(
                scheduler.vacuum_entity, POLICY_CONTROL
            ):
                raise Unauthorized(
                    context=call.context,
                    entity_id=scheduler.vacuum_entity,
                    permission=POLICY_CONTROL,
                )
        return scheduler

    async def clean_due(call: ServiceCall) -> None:
        scheduler = await target(call)
        await scheduler.async_clean_due_rooms(
            dry_run=bool(call.data.get("dry_run", False))
        )

    async def clean_rooms(call: ServiceCall) -> None:
        scheduler = await target(call)
        await scheduler.async_clean_rooms(
            [str(room_id) for room_id in call.data["room_ids"]],
            dry_run=bool(call.data.get("dry_run", False)),
        )

    async def dismiss_today(call: ServiceCall) -> None:
        scheduler = await target(call)
        await scheduler.async_dismiss_today()

    async def mark_room_clean(call: ServiceCall) -> None:
        scheduler = await target(call)
        await scheduler.async_mark_rooms_clean(
            [str(room_id) for room_id in call.data["room_ids"]]
        )

    async def update_room_config(call: ServiceCall) -> None:
        scheduler = await target(call)
        await scheduler.async_update_room(
            str(call.data["room_id"]), dict(call.data["config"])
        )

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
                vol.Required("config"): ROOM_PATCH,
            },
        ),
    )


@callback
def _register_websocket(hass: HomeAssistant) -> None:
    @websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
    @callback
    def subscribe(hass, connection, msg):
        @callback
        def publish():
            states = [
                scheduler.serialize_state()
                for scheduler in hass.data[DOMAIN].values()
                if connection.user.permissions.check_entity(
                    scheduler.vacuum_entity, POLICY_READ
                )
            ]
            connection.send_message(websocket_api.event_message(msg["id"], states))

        connection.subscriptions[msg["id"]] = async_dispatcher_connect(
            hass, SIGNAL_CHANGED, publish
        )
        connection.send_result(msg["id"])
        publish()

    websocket_api.async_register_command(hass, subscribe)

    def register(name, fields, command, *, preview=False):
        schema = {
            vol.Required("type"): f"{DOMAIN}/{name}",
            vol.Required("scheduler_id"): str,
            **{vol.Required(key): validator for key, validator in fields.items()},
        }

        @websocket_api.websocket_command(schema)
        @websocket_api.async_response
        async def handle(hass, connection, msg):
            try:
                scheduler = _get_scheduler(hass, msg["scheduler_id"])
                policy = POLICY_READ if preview else POLICY_CONTROL
                if not connection.user.permissions.check_entity(
                    scheduler.vacuum_entity, policy
                ):
                    raise SchedulerError(
                        "unauthorized", "Access to this vacuum is restricted."
                    )
                result = await command(scheduler, **{key: msg[key] for key in fields})
                if name == "start_plan" and not result["started"]:
                    raise SchedulerError(result["reason"], "Could not start plan")
            except SchedulerError as err:
                connection.send_error(msg["id"], err.code, str(err))
            except (ValueError, vol.Invalid) as err:
                connection.send_error(msg["id"], "invalid_config", str(err))
            except (HomeAssistantError, TimeoutError) as err:
                connection.send_error(msg["id"], "service_failed", str(err))
            else:
                connection.send_result(
                    msg["id"], result if preview else scheduler.serialize_state()
                )

        websocket_api.async_register_command(hass, handle)

    run = {"run_id": str}
    step = {**run, "step_id": str}
    steps = vol.All([dict], vol.Length(min=1))
    rooms = {"room_ids": [str]}
    register(
        "update_global",
        {"config": dict},
        lambda s, config: s.async_update_global(config),
    )
    register("save_favorite", {"favorite": dict}, VacuumScheduler.async_save_favorite)
    register(
        "delete_favorite", {"reference": dict}, VacuumScheduler.async_delete_favorite
    )
    register(
        "update_room",
        {"room_id": str, "config": dict},
        lambda s, room_id, config: s.async_update_room(room_id, config),
    )
    register("dismiss_today", {}, VacuumScheduler.async_dismiss_today)
    register("mark_room_clean", rooms, VacuumScheduler.async_mark_rooms_clean)
    register("skip_rooms_today", rooms, VacuumScheduler.async_skip_rooms_today)
    register("preview_plan", rooms, VacuumScheduler.async_preview_plan, preview=True)
    register(
        "start_plan",
        {"source": vol.In({"due", "custom"}), "steps": steps},
        VacuumScheduler.async_start_plan,
    )
    register(
        "append_steps", {**run, "steps": steps}, VacuumScheduler.async_append_steps
    )
    register(
        "reorder_pending_steps",
        {**run, "step_ids": [str]},
        VacuumScheduler.async_reorder_pending_steps,
    )
    register("remove_pending_step", step, VacuumScheduler.async_remove_pending_step)
    register(
        "skip_current_step",
        step,
        lambda s, **ids: s.async_finish_current_step(**ids, status="skipped"),
    )
    register(
        "mark_current_step_done",
        step,
        lambda s, **ids: s.async_finish_current_step(**ids, status="done"),
    )
    register("send_home", run, VacuumScheduler.async_send_home)
    register("pause_run", run, VacuumScheduler.async_pause_active_run)
    register("resume_run", run, VacuumScheduler.async_resume_active_run)
    register("cancel_run", run, VacuumScheduler.async_cancel_active_run)
