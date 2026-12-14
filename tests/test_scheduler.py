from copy import deepcopy
from datetime import UTC, datetime, timedelta
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

from custom_components.vacuum_scheduler import scheduler as sc
from custom_components.vacuum_scheduler.model import default_room_config, normalize_options


class SchedulerTest(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = datetime(2026, 12, 11, 14, 15, tzinfo=UTC)
        self.enterContext(patch.object(sc.dt_util, "now", lambda: self.now))
        self.enterContext(patch.object(sc, "Store", return_value=AsyncMock()))
        self.hass = Mock()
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
            data={"vacuum_entity": "vacuum.robot", "valetudo_robot_id": "robot"},
            options={"rooms": {"6": room}},
        )
        self.scheduler = sc.VacuumScheduler(self.hass, entry)
        self.start = self.scheduler._send_step_start = AsyncMock()
        await self.scheduler.async_clean_rooms(["6"])
        self.run_id = self.scheduler.active_run["run_id"]

    async def test_shared_favorites_preserve_steps_and_schedule(self):
        plan = await self.scheduler.async_preview_plan(["6"])
        favorite = {"name": "Спальня", "steps": plan}
        self.scheduler.next_scheduled = "2026-12-13T10:00:00+00:00"
        await self.scheduler.async_update_global({"save_favorite": favorite})
        saved = self.hass.config_entries.async_update_entry.call_args.kwargs["options"]
        self.assertEqual(normalize_options(saved)["favorites"], [favorite])
        self.assertEqual(self.scheduler.next_scheduled, "2026-12-13T10:00:00+00:00")
        with self.assertRaisesRegex(ValueError, "already exists"):
            await self.scheduler.async_update_global(
                {"save_favorite": {**favorite, "name": " спальня "}}
            )
        with self.assertRaisesRegex(ValueError, "Unknown room"):
            await self.scheduler.async_update_global(
                {"save_favorite": {"name": "Other", "steps": [*plan, {"room_id": "missing"}]}}
            )
        await self.scheduler.async_update_global({"delete_favorite": "Спальня"})
        self.assertEqual(self.scheduler.options["favorites"], [])
        self.start.assert_awaited_once()

    async def test_edit_favorite_replaces_in_place_and_rejects_stale_edits(self):
        plan = await self.scheduler.async_preview_plan(["6"])
        original = {"name": "Спальня", "steps": plan}
        other = {"name": "Вечір", "steps": plan[:1]}
        for favorite in (original, other):
            await self.scheduler.async_update_global({"save_favorite": favorite})
        with self.assertRaisesRegex(ValueError, "already exists"):
            await self.scheduler.async_update_global(
                {"save_favorite": {**original, "name": " вечір ", "previous": original}}
            )
        with self.assertRaisesRegex(ValueError, "Unknown room"):
            await self.scheduler.async_update_global(
                {"save_favorite": {**original, "steps": [{"room_id": "gone"}], "previous": original}}
            )
        edited = {"name": "Помити спальню", "steps": plan[1:]}
        await self.scheduler.async_update_global(
            {"save_favorite": {**edited, "previous": original}}
        )
        with self.assertRaisesRegex(ValueError, "Favorite changed"):
            await self.scheduler.async_update_global(
                {"save_favorite": {**original, "previous": original}}
            )
        saved = self.hass.config_entries.async_update_entry.call_args.kwargs["options"]
        self.assertEqual(normalize_options(saved)["favorites"], [edited, other])
        self.assertEqual(self.scheduler.options["favorites"], [edited, other])
        self.start.assert_awaited_once()

    async def observe(self, state, seconds=15):
        self.states["vacuum.robot"] = state
        self.now += timedelta(seconds=seconds)
        await self.scheduler._reconcile_active_run("interval")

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
        self.start.assert_awaited_once()
        await self.scheduler.async_resume_active_run(self.run_id)
        self.assertEqual(
            self.start.await_args.args[1], self.start.await_args_list[0].args[1]
        )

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
        self.start.assert_awaited_once()
        self.assertEqual(self.scheduler.active_run["status"], "waiting_for_charge")

    async def test_interrupted_mop_survives_restart_and_retries_before_next_pass(self):
        await self.observe("cleaning")
        await self.observe("returning")
        await self.observe("docked")
        await self.observe("cleaning")
        await self.observe("error")
        self.states["sensor.robot_error"] = "Low battery"
        await self.observe("docked")
        self.scheduler.active_run = self.scheduler._normalize_active_run(
            deepcopy(self.scheduler.store.async_save.await_args.args[0]["active_run"])
        )
        self.states["sensor.robot_error"] = "No error"
        await self.observe("docked", 3600)
        self.assertEqual(self.start.await_count, 2)
        self.states["sensor.robot_battery_level"] = "100"
        await self.observe("docked")
        self.assertEqual(self.start.await_count, 3)
        self.assertEqual(
            self.start.await_args.args[0]["step_id"],
            self.start.await_args_list[1].args[0]["step_id"],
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
        self.start.assert_awaited_once()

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
        self.start.assert_awaited_once()
