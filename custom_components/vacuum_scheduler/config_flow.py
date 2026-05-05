from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.const import CONF_NAME
from homeassistant.helpers import entity_registry
from homeassistant.helpers import selector

from .const import CONF_VACUUM_ENTITY, CONF_VALETUDO_ROBOT_ID, DOMAIN
from .model import default_options


class VacuumSchedulerConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> config_entries.ConfigFlowResult:
        errors: dict[str, str] = {}

        if user_input is not None:
            vacuum_entity = str(user_input[CONF_VACUUM_ENTITY])
            if not vacuum_entity.startswith("vacuum.valetudo_"):
                errors[CONF_VACUUM_ENTITY] = "valetudo_required"
            else:
                registry = entity_registry.async_get(self.hass)
                entity_entry = registry.async_get(vacuum_entity)
                robot_id = None
                if entity_entry and isinstance(entity_entry.unique_id, str) and entity_entry.unique_id.endswith("_vacuum"):
                    robot_id = entity_entry.unique_id.removesuffix("_vacuum")
                if not robot_id:
                    errors[CONF_VACUUM_ENTITY] = "valetudo_required"
                else:
                    await self.async_set_unique_id(f"{DOMAIN}_{vacuum_entity}")
                    self._abort_if_unique_id_configured()
                    return self.async_create_entry(
                        title=user_input.get(CONF_NAME) or "Vacuum Scheduler",
                        data={
                            CONF_VACUUM_ENTITY: vacuum_entity,
                            CONF_VALETUDO_ROBOT_ID: robot_id,
                        },
                        options=default_options(),
                    )

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema(
                {
                    vol.Optional(CONF_NAME, default="Vacuum Scheduler"): str,
                    vol.Required(CONF_VACUUM_ENTITY): selector.EntitySelector(
                        selector.EntitySelectorConfig(domain="vacuum")
                    ),
                }
            ),
            errors=errors,
        )
