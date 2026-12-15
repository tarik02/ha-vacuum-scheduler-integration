from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant import config_entries
from homeassistant.const import CONF_NAME
from homeassistant.helpers import entity_registry, selector

from .const import CONF_VACUUM_ENTITY, CONF_VALETUDO_ROBOT_ID, DOMAIN
from .model import default_options
from .valetudo import discover_entities


class VacuumSchedulerConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        errors: dict[str, str] = {}

        if user_input is not None:
            vacuum_entity = str(user_input[CONF_VACUUM_ENTITY])
            registry = entity_registry.async_get(self.hass)
            entry = registry.async_get(vacuum_entity)
            if (
                entry
                and entry.platform == "mqtt"
                and entry.domain == "vacuum"
                and not entry.disabled
                and entry.unique_id.endswith("_vacuum")
                and "MapSegments"
                in discover_entities(
                    self.hass, vacuum_entity, entry.unique_id.removesuffix("_vacuum")
                )
            ):
                robot_id = entry.unique_id.removesuffix("_vacuum")
                await self.async_set_unique_id(f"{DOMAIN}_{robot_id}")
                self._abort_if_unique_id_configured()
                return self.async_create_entry(
                    title=user_input.get(CONF_NAME) or "Vacuum Scheduler",
                    data={
                        CONF_VACUUM_ENTITY: vacuum_entity,
                        CONF_VALETUDO_ROBOT_ID: robot_id,
                        "mqtt_prefix": user_input.get("mqtt_prefix", "valetudo"),
                    },
                    options=default_options(),
                )
            errors[CONF_VACUUM_ENTITY] = "valetudo_required"

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema(
                {
                    vol.Optional(CONF_NAME, default="Vacuum Scheduler"): str,
                    vol.Optional("mqtt_prefix", default="valetudo"): vol.Match(
                        r"^[^+#/]+(?:/[^+#/]+)*$"
                    ),
                    vol.Required(CONF_VACUUM_ENTITY): selector.EntitySelector(
                        selector.EntitySelectorConfig(domain="vacuum")
                    ),
                }
            ),
            errors=errors,
        )
