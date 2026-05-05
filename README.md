# vacuum scheduler integration

This package contains the Home Assistant backend integration used by the card.

## scope

- integration implementation in `custom_components/vacuum_scheduler/`
- manifest and config flow metadata in `custom_components/vacuum_scheduler/manifest.json`
- package config in `pyproject.toml`

## local setup

From `ha-vacuum-scheduler-integration/`:

- `uv sync`
- `uv run python -m compileall custom_components/vacuum_scheduler`

## validation

The manifest and module layout are validated by `just check-integration` via checks run from the root `justfile`.

## deployment

- `just deploy-integration` syncs the integration package to `HA_HOST` and `HA_CONFIG_DIR`.
- defaults are set in the root `justfile` (`HA_HOST=root@homeassistant`, `HA_CONFIG_DIR=/homeassistant`).
