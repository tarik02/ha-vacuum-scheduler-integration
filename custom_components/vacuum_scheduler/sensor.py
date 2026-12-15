from __future__ import annotations

from homeassistant.components.sensor import SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback

from .const import DOMAIN
from .scheduler import VacuumScheduler


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    scheduler: VacuumScheduler = hass.data[DOMAIN][entry.entry_id]
    async_add_entities([VacuumSchedulerStatusSensor(scheduler)])


class VacuumSchedulerStatusSensor(SensorEntity):
    _attr_should_poll = False
    _attr_icon = "mdi:robot-vacuum"
    _attr_name = "Vacuum Scheduler"

    def __init__(self, scheduler: VacuumScheduler) -> None:
        self._scheduler = scheduler
        self._attr_unique_id = f"{scheduler.entry.entry_id}_status"

    async def async_added_to_hass(self) -> None:
        self.async_on_remove(self._scheduler.add_listener(self.async_write_ha_state))

    @property
    def native_value(self) -> str:
        run = self._scheduler.active_run
        if run:
            return str(run["status"])
        if self._scheduler.last_skip_reason:
            return "skipped"
        return "idle"

    @property
    def extra_state_attributes(self) -> dict[str, object]:
        return {
            "scheduler_id": self._scheduler.entry.entry_id,
            "vacuum_entity": self._scheduler.vacuum_entity,
        }
