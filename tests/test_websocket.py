"""Exercise the HA command schemas, dispatcher, registry and persisted state together."""

import json
from datetime import UTC, datetime
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

from homeassistant.components import websocket_api
from homeassistant.config_entries import ConfigEntries, ConfigEntry
from homeassistant.core import Context, HomeAssistant
from homeassistant.exceptions import HomeAssistantError, Unauthorized
from homeassistant.helpers import device_registry, entity_registry

from custom_components.vacuum_scheduler import (
    DOMAIN,
    _register_services,
    _register_websocket,
)
from custom_components.vacuum_scheduler.config_flow import VacuumSchedulerConfigFlow
from custom_components.vacuum_scheduler.scheduler import VacuumScheduler


class WebsocketTest(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        hass = self.hass = HomeAssistant(self.enterContext(TemporaryDirectory()))
        self.addCleanup(hass.import_executor.shutdown)
        device_registry.async_setup(hass)
        hass.config_entries = ConfigEntries(hass, {})
        await hass.config_entries.async_initialize()
        await device_registry.async_load(hass, load_empty=True)
        await entity_registry.async_load(hass, load_empty=True)
        registry = entity_registry.async_get(hass)
        mqtt = ConfigEntry(
            domain="mqtt",
            title="MQTT",
            source="user",
            data={},
            options={},
            version=1,
            minor_version=1,
            unique_id=None,
            discovery_keys={},
            subentries_data=[],
        )
        hass.config_entries._entries[mqtt.entry_id] = mqtt
        device = device_registry.async_get(hass).async_get_or_create(
            config_entry_id=mqtt.entry_id, identifiers={("mqtt", "robot")}
        )
        for domain, unique, name in [
            ("vacuum", "vacuum", "renamed"),
            ("sensor", "sensor_error", "fault"),
            ("sensor", "sensor_battery_level", "charge"),
            ("sensor", "sensor_MapSegments", "rooms"),
        ]:
            registry.async_get_or_create(
                domain,
                "mqtt",
                f"robot_{unique}",
                suggested_object_id=name,
                device_id=device.id,
            )
        hass.states.async_set("vacuum.renamed", "docked")
        hass.states.async_set("sensor.fault", "No error")
        hass.states.async_set("sensor.charge", "12")
        hass.states.async_set("sensor.rooms", "1", {"6": "Bedroom"})

        def background(hass, coro, name):
            return hass.async_create_task(coro, name)

        self.entry = SimpleNamespace(
            entry_id="robot",
            title="My robot",
            options={},
            data={
                "vacuum_entity": "vacuum.original",
                "valetudo_robot_id": "robot",
                "mqtt_prefix": "house/robots",
            },
            async_create_background_task=background,
        )
        self.scheduler = VacuumScheduler(hass, self.entry)
        hass.data[DOMAIN] = {"robot": self.scheduler}
        _register_websocket(hass)
        self.connection = Mock(subscriptions={})
        self.events = []
        self.connection.send_message.side_effect = lambda message: self.events.append(
            message["event"]
        )
        self.handlers = hass.data[websocket_api.DOMAIN]
        await self.scheduler.async_start()
        self.addAsyncCleanup(self.scheduler.async_stop)
        await hass.async_block_till_done()

    async def command(self, name, **kwargs):
        key = f"{DOMAIN}/{name}"
        handle, schema = self.handlers[key]
        payload = {"type": key, "id": 1, **kwargs}
        handle(self.hass, self.connection, schema(payload) if schema else payload)
        await self.hass.async_block_till_done(wait_background_tasks=True)
        self.connection.async_handle_exception.assert_not_called()

    async def test_updates_while_idle_and_releases_subscription(self):
        await self.command("subscribe")
        [state] = self.events[-1]
        self.assertEqual(state["rooms"][0]["name"], "Bedroom")
        self.assertEqual(state["vacuum_entity"], "vacuum.renamed")
        self.hass.states.async_set("sensor.charge", "100.0")
        await self.hass.async_block_till_done()
        self.assertEqual(self.events[-1][0]["vacuum_status"]["battery_level"], "100.0")
        self.connection.subscriptions[1]()
        self.hass.states.async_set("sensor.charge", "95")
        await self.hass.async_block_till_done()
        self.assertEqual(self.events[-1][0]["vacuum_status"]["battery_level"], "100.0")

    async def test_reports_specific_failures(self):
        self.hass.states.async_set("vacuum.renamed", "cleaning")
        await self.command(
            "start_plan",
            scheduler_id="robot",
            source="custom",
            steps=[{"room_id": "6", "kind": "mop", "water_volume": 2}],
        )
        self.assertEqual(
            self.connection.send_error.call_args.args[1], "vacuum_busy_cleaning"
        )
        await self.command("resume_run", scheduler_id="robot", run_id="old")
        self.assertEqual(self.connection.send_error.call_args.args[1], "run_changed")

    async def test_mqtt_and_queue_actions(self):
        sent = []

        async def receive(call):
            sent.append(call.data)

        self.hass.services.async_register("mqtt", "publish", receive)
        args = {"scheduler_id": "robot"}
        await self.command(
            "start_plan",
            **args,
            source="custom",
            steps=[
                {"room_id": "6", "kind": "vacuum", "iterations": 1, "suction_level": 2}
            ],
        )
        self.assertEqual(
            sent[-1]["topic"], "house/robots/robot/MapSegmentationCapability/clean/set"
        )
        run = self.scheduler.serialize_state()["active_run"]
        args["run_id"] = run["run_id"]
        await self.command(
            "append_steps",
            **args,
            steps=[
                {"room_id": "6", "kind": "mop", "water_volume": volume}
                for volume in (2, 4)
            ],
        )
        _, a, b = self.scheduler.serialize_state()["active_run"]["steps"]
        await self.command(
            "reorder_pending_steps", **args, step_ids=[b["step_id"], a["step_id"]]
        )
        self.assertEqual(
            self.scheduler.serialize_state()["active_run"]["steps"][1]["water_volume"],
            4,
        )
        await self.command("remove_pending_step", **args, step_id=b["step_id"])
        self.assertEqual(
            len(self.scheduler.serialize_state()["active_run"]["steps"]), 2
        )

        async def fail_stop(call):

            raise HomeAssistantError("offline")

        self.hass.services.async_register("vacuum", "stop", fail_stop)
        await self.command("cancel_run", **args)
        self.assertEqual(self.connection.send_error.call_args.args[1], "service_failed")
        self.assertEqual(
            self.scheduler.serialize_state()["active_run"]["run_id"], args["run_id"]
        )
        self.hass.services.async_register("vacuum", "stop", receive)
        await self.command("cancel_run", **args)
        self.assertIsNone(self.scheduler.serialize_state()["active_run"])

    async def test_invalid_settings_cannot_corrupt_room_history_or_enable_schedule(
        self,
    ):
        await self.command(
            "update_room",
            scheduler_id="robot",
            room_id="6",
            config={"last_cleaned": "not-a-date"},
        )
        self.assertEqual(self.connection.send_error.call_args.args[1], "invalid_config")
        await self.command(
            "update_global",
            scheduler_id="robot",
            config={"enabled": True, "missed_run_grace_minutes": []},
        )
        self.assertEqual(self.connection.send_error.call_args.args[1], "invalid_config")
        self.assertFalse(self.scheduler.serialize_state()["enabled"])
        self.assertIsNone(self.scheduler.serialize_state()["rooms"][0]["last_cleaned"])

    async def test_dashboard_contract(self):
        expected = json.loads(
            (Path(__file__).parent / "fixtures" / "bedroom.json").read_text()
        )
        await self.command(
            "update_global",
            scheduler_id="robot",
            config={
                "schedule": [
                    {
                        "id": "morning",
                        "time": "07:45",
                        "days": ["monday"],
                        "enabled": True,
                    }
                ]
            },
        )
        with patch(
            "homeassistant.util.dt.now",
            return_value=datetime(2026, 12, 14, 12, tzinfo=UTC),
        ):
            await self.command("subscribe")
        [published] = self.events[-1]
        self.assertEqual({key: published[key] for key in expected}, expected)

    async def test_config_flow_requires_discovered_map_and_accepts_renames(self):
        registry = entity_registry.async_get(self.hass)
        registry.async_get_or_create(
            "vacuum", "mqtt", "other_vacuum", suggested_object_id="other"
        )
        flow = VacuumSchedulerConfigFlow()
        flow.hass = self.hass
        flow.context = {"source": "user"}
        flow.flow_id = "setup"
        result = await flow.async_step_user({"vacuum_entity": "vacuum.other"})
        self.assertEqual(result["errors"], {"vacuum_entity": "valetudo_required"})
        result = await flow.async_step_user(
            {"vacuum_entity": "vacuum.renamed", "mqtt_prefix": "house/robots"}
        )
        self.assertEqual(result["data"]["valetudo_robot_id"], "robot")
        self.assertEqual(result["data"]["mqtt_prefix"], "house/robots")

    async def test_dashboard_respects_vacuum_permissions(self):
        self.connection.user.permissions.check_entity.return_value = False
        await self.command("subscribe")
        self.assertEqual(self.events[-1], [])
        await self.command("dismiss_today", scheduler_id="robot")
        self.assertEqual(self.connection.send_error.call_args.args[1], "unauthorized")
        self.assertFalse(self.scheduler.serialize_state()["dismissed_today"])

    async def test_services_enforce_control_but_allow_automations(self):
        _register_services(self.hass)
        user = Mock()
        user.permissions.check_entity.return_value = False
        self.hass.auth = SimpleNamespace(async_get_user=AsyncMock(return_value=user))
        with self.assertRaises(Unauthorized):
            await self.hass.services.async_call(
                DOMAIN,
                "dismiss_today",
                {},
                blocking=True,
                context=Context(user_id="viewer"),
            )
        self.assertFalse(self.scheduler.serialize_state()["dismissed_today"])
        await self.hass.services.async_call(DOMAIN, "dismiss_today", {}, blocking=True)
        self.assertTrue(self.scheduler.serialize_state()["dismissed_today"])
