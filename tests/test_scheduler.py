import json
from copy import deepcopy
from datetime import UTC, datetime, timedelta
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

from custom_components.vacuum_scheduler import scheduler as sc
from custom_components.vacuum_scheduler.model import default_room_config


class SchedulerTest(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = datetime(2026, 12, 11, 14, 15, tzinfo=UTC)
        self.enterContext(patch.object(sc.dt_util, "now", lambda: self.now))
        self.enterContext(patch.object(sc, "Store", return_value=AsyncMock()))
        self.hass = Mock(data={})
        self.hass.services.async_call = AsyncMock()
        self.states = {
            "vacuum.robot": "docked",
            "sensor.robot_error": "No error",
            "sensor.robot_battery_level": "50",
        }
        self.hass.states.get.side_effect = lambda key: SimpleNamespace(
            state=self.states[key]
        )
        room = default_room_config("6", "Bedroom", 6)
        room.update(mop_passes=2, repeats=3)
        entry = SimpleNamespace(
            entry_id="test",
            title="Test",
            data={"vacuum_entity": "vacuum.robot", "valetudo_robot_id": "robot"},
            options={"rooms": {"6": room}},
        )
        self.scheduler = sc.VacuumScheduler(self.hass, entry)
        self.scheduler._sensors = {
            "error": "sensor.robot_error",
            "battery_level": "sensor.robot_battery_level",
        }
        self.enterContext(
            patch(
                "custom_components.vacuum_scheduler.valetudo.asyncio.sleep",
                new=AsyncMock(),
            )
        )
        await self.scheduler.async_clean_rooms(["6"])
        self.run_id = self.scheduler.active_run["run_id"]

    @property
    def starts(self):
        return [
            json.loads(call.args[2]["payload"])
            for call in self.hass.services.async_call.await_args_list
            if call.args[:2] == ("mqtt", "publish")
            and call.args[2]["topic"].endswith("/clean/set")
        ]

    async def observe(self, state, seconds=15):
        self.states["vacuum.robot"] = state
        self.now += timedelta(seconds=seconds)
        await self.scheduler._handle_run_reconcile_interval(self.now)

    def assert_pending(self):
        self.assertEqual(
            [s["status"] for s in self.scheduler.active_run["steps"]], ["pending"] * 3
        )
        self.assertIsNone(self.scheduler.options["rooms"]["6"]["last_cleaned"])

    async def test_unconfirmed_start_pauses_until_manual_retry(self):
        await self.observe("docked", 5)
        await self.observe("docked", 10)
        await self.observe("docked", 90)
        self.assert_pending()
        self.assertEqual(self.scheduler.active_run["status"], "paused_at_home")
        self.assertEqual(len(self.starts), 1)
        await self.scheduler.async_resume_active_run(self.run_id)
        self.assertEqual(self.starts[-1], self.starts[0])

    async def test_bedroom_home_and_early_resume_during_low_battery(self):
        await self.observe("cleaning")
        await self.observe("error")
        self.states["sensor.robot_error"] = "Low battery"
        await self.scheduler.async_send_home(self.run_id)
        await self.scheduler.async_resume_active_run(self.run_id)
        await self.observe("docked", 3)
        self.states.update(
            {"sensor.robot_error": "No error", "sensor.robot_battery_level": "11"}
        )
        await self.observe("docked", 100)
        self.assert_pending()
        self.assertEqual(len(self.starts), 1)
        self.assertEqual(self.scheduler.active_run["status"], "waiting_for_charge")

    async def test_interrupted_mop_survives_restart_and_retries_before_next_pass(self):
        await self.observe("cleaning")
        await self.observe("returning")
        await self.observe("docked")
        interrupted_id = self.scheduler.active_run["current_step_id"]
        await self.observe("cleaning")
        await self.observe("error")
        self.states["sensor.robot_error"] = "Low battery"
        await self.observe("docked")
        self.scheduler.active_run = self.scheduler._normalize_active_run(
            deepcopy(self.scheduler.store.async_save.await_args.args[0]["active_run"])
        )
        self.states["sensor.robot_error"] = "No error"
        await self.observe("docked", 3600)
        self.assertEqual(len(self.starts), 2)
        self.states["sensor.robot_battery_level"] = "100"
        await self.observe("docked")
        self.assertEqual(len(self.starts), 3)
        self.assertEqual(
            self.scheduler.active_run["current_step_id"],
            interrupted_id,
        )
        await self.observe("cleaning")
        await self.observe("docked")
        self.assertIsNone(self.scheduler.options["rooms"]["6"]["last_cleaned"])
        await self.observe("docked")
        await self.observe("cleaning")
        await self.observe("returning")
        self.assertEqual(
            self.scheduler.options["rooms"]["6"]["last_cleaned"], self.now.isoformat()
        )

    async def test_error_then_return_does_not_finish_step(self):
        await self.observe("cleaning")
        await self.observe("error")
        await self.observe("returning")
        await self.observe("docked")
        self.assert_pending()
        self.assertEqual(len(self.starts), 1)

    async def test_home_override_prevents_automatic_retry(self):
        await self.observe("cleaning")
        self.states["sensor.robot_error"] = "Low battery"
        await self.observe("error")
        await self.scheduler.async_send_home(self.run_id)
        self.states.update(
            {"sensor.robot_error": "No error", "sensor.robot_battery_level": "100"}
        )
        await self.observe("docked")
        await self.observe("docked", 3600)
        self.assert_pending()
        self.assertEqual(len(self.starts), 1)

    async def test_pause_during_low_battery_return_keeps_step_pending(self):
        await self.observe("cleaning")
        await self.scheduler.async_pause_active_run(self.run_id)
        self.states["sensor.robot_error"] = "Low battery"
        await self.observe("returning")
        self.states.update(
            {"sensor.robot_error": "No error", "sensor.robot_battery_level": "100.0"}
        )
        await self.observe("docked")
        self.assert_pending()
        self.assertEqual(
            self.scheduler.serialize_state()["active_run"]["status"], "paused_at_home"
        )
        self.assertEqual(len(self.starts), 1)

    async def test_missing_charge_sensor_recovers_with_decimal_percent(self):
        await self.observe("cleaning")
        self.states["sensor.robot_error"] = "Low battery"
        await self.observe("returning")
        self.states.update(
            {
                "sensor.robot_error": "No error",
                "sensor.robot_battery_level": "unavailable",
            }
        )
        await self.observe("docked")
        self.assertEqual(
            self.scheduler.serialize_state()["last_error"], "charge_sensors_unavailable"
        )
        self.states["sensor.robot_battery_level"] = "100.0"
        await self.observe("docked")
        self.assertEqual(self.starts, [self.starts[0]] * 2)
        self.assertIsNone(self.scheduler.serialize_state()["last_error"])
