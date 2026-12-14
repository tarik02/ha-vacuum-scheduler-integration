from types import SimpleNamespace
from unittest import IsolatedAsyncioTestCase
from unittest.mock import AsyncMock, Mock, patch

from homeassistant.components import frontend

from custom_components import vacuum_scheduler


class FrontendTest(IsolatedAsyncioTestCase):
    async def test_dashboard_module_uses_the_installed_version(self):
        modules = set()
        hass = SimpleNamespace(
            http=AsyncMock(),
            services=Mock(),
            data={frontend.DATA_EXTRA_MODULE_URL: modules},
        )
        with patch.object(
            vacuum_scheduler,
            "async_get_integration",
            return_value=SimpleNamespace(version="1.2.3"),
        ):
            await vacuum_scheduler.async_setup(hass, {})
        [path] = hass.http.async_register_static_paths.await_args.args[0]
        self.assertEqual(modules, {f"{path.url_path}?v=1.2.3"})
        self.assertTrue(path.path.endswith("/www/vacuum-scheduler-card.js"))
