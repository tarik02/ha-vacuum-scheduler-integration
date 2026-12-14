from datetime import UTC, datetime, timedelta
from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

from homeassistant.exceptions import HomeAssistantError

from custom_components.vacuum_scheduler import scheduler as sc
from custom_components.vacuum_scheduler.model import default_room_config


class RecoveryTest(IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = datetime(2026, 12, 14, 10, 0, tzinfo=UTC)
        self.enterContext(patch.object(sc.dt_util, "now", lambda: self.now))
        self.enterContext(patch.object(sc, "Store", return_value=AsyncMock()))
        self.hass = Mock(data={})
        self.hass.services.async_call = AsyncMock()
        self.states = {
            "vacuum.robot": "docked",
            "sensor.robot_error": "No error",
            "sensor.robot_battery_level": "90",
        }
        self.hass.states.get.side_effect = lambda key: (
            SimpleNamespace(state=self.states[key]) if key in self.states else None
        )
        self.entry = SimpleNamespace(
            entry_id="test",
            title="Robot",
            data={"vacuum_entity": "vacuum.robot", "valetudo_robot_id": "robot"},
            options={
                "rooms": {"6": default_room_config("6", "Bedroom", 6)},
                "enabled": True,
                "schedule": [
                    {"id": "work", "time": "10:00", "days": ["monday"], "enabled": True}
                ],
            },
        )
        self.scheduler = sc.VacuumScheduler(self.hass, self.entry)

    async def test_order_change_preserves_retry_during_grace(self):
        self.states["vacuum.robot"] = "cleaning"
        await self.scheduler.async_maybe_run()
        self.now += timedelta(minutes=5)
        await self.scheduler.async_update_global({"room_order": ["6"]})
        self.states["vacuum.robot"] = "docked"
        self.now += timedelta(minutes=5)
        await self.scheduler.async_maybe_run()
        self.assertEqual(self.scheduler.active_run["source"], "scheduled")
        self.assertEqual(self.scheduler.next_scheduled, "2026-12-21T10:00:00+00:00")

    async def test_failed_pause_does_not_requeue_completed_work(self):
        await self.scheduler.async_clean_rooms(["6"])
        self.states["vacuum.robot"] = "cleaning"
        await self.scheduler._handle_run_reconcile_interval(self.now)
        self.hass.services.async_call.side_effect = HomeAssistantError("offline")
        with self.assertRaises(HomeAssistantError):
            await self.scheduler.async_pause_active_run(
                self.scheduler.active_run["run_id"]
            )
        self.states["vacuum.robot"] = "returning"
        await self.scheduler._handle_run_reconcile_interval(self.now)
        self.assertEqual(self.scheduler.active_run["steps"][0]["status"], "done")

    async def test_empty_days_rejected_before_modifying_config(self):
        with self.assertRaises(ValueError):
            await self.scheduler.async_update_global(
                {"enabled": False, "schedule": [{"days": [], "time": "08:15"}]}
            )
        self.assertTrue(self.scheduler.options["enabled"])

    async def test_dismissal_does_not_rewrite_unchanged_storage(self):
        await self.scheduler.async_dismiss_today()
        writes = self.scheduler.store.async_save.await_count
        for minute in range(1, 10):
            await self.scheduler.async_maybe_run(self.now + timedelta(minutes=minute))
        self.assertEqual(self.scheduler.store.async_save.await_count, writes)

    async def test_shared_favorites_preserve_steps_and_schedule(self):
        plan = await self.scheduler.async_preview_plan(["6"])
        favorite = {"name": "Спальня", "steps": plan}
        self.scheduler.next_scheduled = "2026-12-21T10:00:00+00:00"
        await self.scheduler.async_save_favorite(favorite)
        saved = self.scheduler.store.async_save.await_args.args[0]
        self.assertEqual(saved["options"]["favorites"][0]["steps"], plan)
        self.assertEqual(saved["next_scheduled"], "2026-12-21T10:00:00+00:00")
        with self.assertRaisesRegex(ValueError, "already exists"):
            await self.scheduler.async_save_favorite({**favorite, "name": " спальня "})
        with self.assertRaisesRegex(ValueError, "Unknown room"):
            await self.scheduler.async_save_favorite(
                {"name": "Other", "steps": [*plan, {"room_id": "gone"}]}
            )
        item = self.scheduler.serialize_state()["favorites"][0]
        await self.scheduler.async_delete_favorite(
            {"id": item["id"], "revision": item["revision"]}
        )
        self.assertEqual(self.scheduler.serialize_state()["favorites"], [])
        self.hass.services.async_call.assert_not_awaited()

    async def test_edit_favorite_replaces_in_place_and_rejects_stale_edits(self):
        plan = await self.scheduler.async_preview_plan(["6"])
        await self.scheduler.async_save_favorite({"name": "Спальня", "steps": plan})
        await self.scheduler.async_save_favorite({"name": "Вечір", "steps": plan[:1]})
        first, other = self.scheduler.serialize_state()["favorites"]
        ref = {"id": first["id"], "revision": first["revision"]}
        change = {"name": "Помити спальню", "steps": plan[1:], "previous": ref}
        with self.assertRaisesRegex(ValueError, "already exists"):
            await self.scheduler.async_save_favorite({**change, "name": " вечір "})
        with self.assertRaisesRegex(ValueError, "Unknown room"):
            await self.scheduler.async_save_favorite(
                {**change, "steps": [{"room_id": "gone"}]}
            )
        await self.scheduler.async_save_favorite(change)
        with self.assertRaisesRegex(ValueError, "Favorite changed"):
            await self.scheduler.async_save_favorite(change)
        with self.assertRaisesRegex(ValueError, "Favorite changed"):
            await self.scheduler.async_delete_favorite(ref)
        expected = [
            {
                "id": first["id"],
                "revision": 2,
                "name": change["name"],
                "steps": plan[1:],
            },
            other,
        ]
        self.assertEqual(self.scheduler.serialize_state()["favorites"], expected)
        self.assertEqual(
            self.scheduler.store.async_save.await_args.args[0]["options"]["favorites"],
            expected,
        )
        self.hass.services.async_call.assert_not_awaited()

    async def test_busy_past_grace_skips_only_this_occurrence(self):
        self.states["vacuum.robot"] = "cleaning"
        await self.scheduler.async_maybe_run()
        self.now += timedelta(minutes=181)
        self.states["vacuum.robot"] = "docked"
        await self.scheduler.async_maybe_run()
        state = self.scheduler.serialize_state()
        self.assertIsNone(state["active_run"])
        self.assertEqual(state["last_skip_reason"], "missed_schedule_expired")
        self.assertEqual(state["next_scheduled"], "2026-12-21T10:00:00+00:00")
