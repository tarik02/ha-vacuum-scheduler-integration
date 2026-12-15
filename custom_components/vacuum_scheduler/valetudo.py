"""Discover sensors by MQTT identity, independent of the entity names chosen in HA."""

import asyncio
import json
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import entity_registry

STATUS_FIELDS = (
    "mode",
    "fan",
    "water",
    "mop_attachment",
    "status_flag",
    "dock_status",
    "battery_level",
    "error",
)


def discover_entities(
    hass: HomeAssistant, vacuum: str, robot_id: str
) -> dict[str, str]:
    registry = entity_registry.async_get(hass)
    entry = registry.async_get(vacuum)
    if entry is None or not entry.device_id or entry.unique_id != f"{robot_id}_vacuum":
        return {}
    sensors = {}
    for sensor in entity_registry.async_entries_for_device(registry, entry.device_id):
        if sensor.platform != "mqtt" or sensor.disabled:
            continue
        prefix = f"{robot_id}_{sensor.domain}_"
        if sensor.unique_id.startswith(prefix) and sensor.unique_id.removeprefix(
            prefix
        ) in (*STATUS_FIELDS, "MapSegments"):
            sensors[sensor.unique_id.removeprefix(prefix)] = sensor.entity_id
    return sensors


async def send_step(hass: HomeAssistant, topic: str, payload: dict[str, Any]) -> None:
    async def publish(suffix: str, value: str) -> None:
        await hass.services.async_call(
            "mqtt",
            "publish",
            {"topic": f"{topic}/{suffix}", "payload": value},
            blocking=True,
        )

    await publish("OperationModeControlCapability/preset/set", payload["mode_preset"])
    if "fan_preset" in payload:
        await publish("FanSpeedControlCapability/preset/set", payload["fan_preset"])
    else:
        await publish("WaterUsageControlCapability/preset/set", payload["water_preset"])
    await asyncio.sleep(1)
    await publish(
        "MapSegmentationCapability/clean/set",
        json.dumps(
            {
                "action": "start_segment_action",
                "segment_ids": payload["segment_ids"],
                "iterations": payload["iterations"],
                "customOrder": True,
            }
        ),
    )
