# Vacuum Scheduler

A Home Assistant integration and dashboard card for Valetudo vacuums. Build a queue of
room vacuuming and mopping steps, reorder pending work and schedule recurring cleaning.

## Install with HACS

1. Set up Valetudo MQTT discovery in Home Assistant. Check that the vacuum, map segments,
   battery level and error entities are available.
2. In HACS, open **Custom repositories** and add
   `https://github.com/tarik02/ha-vacuum-scheduler-integration` as an **Integration**.
3. Download a published release and restart Home Assistant.
4. In **Settings → Devices & services**, add **Vacuum Scheduler** and select the vacuum.
   If you changed the Valetudo MQTT prefix, enter it here (default `valetudo`).
5. Refresh the browser and add **Vacuum Scheduler Card** to a dashboard.

The release includes the card. The integration registers it automatically. If you previously
installed the standalone card, remove its old resource from **Settings → Dashboards → Resources**
and reload the page to avoid loading two versions. Existing cards keep the same type.

```yaml
type: custom:vacuum-scheduler-card
```

With multiple schedulers, choose one in the card editor. The card waits for the selected
scheduler if it goes offline. You can rename the vacuum and its sensors in Home Assistant.
Keep the map segments sensor enabled for room discovery.

Update the card and integration together. The card subscribes to `vacuum_scheduler/subscribe`
for live state. The status sensor exposes only the scheduler and vacuum identifiers as
attributes. Home Assistant stores room history, schedules, favorites and the active queue
together in one storage record per scheduler.

## Quick cleaning

Select rooms, choose a mode and tap **Start cleaning**. **Default** uses each room’s
settings. **Dry**, **Wet** and **Both** override the mode for this run only. **Advanced**
opens the step editor for reordering, suction, water and passes.

**Save favorite** stores a named copy of the selected steps for everyone using this
scheduler. Tap a favorite to start it immediately. To make changes, tap **Edit** beside
**Favorites** and choose a scenario. The same editor opens from **Save favorite** or
**Settings → Preferences**. Rename the scenario, edit its steps or add rooms, then tap
**Save**. Use the trash button to delete it for everyone. Missing rooms block starting a
favorite until you remove those rooms in the editor or they return to the map.
Use **Settings → Rooms → Mark as cleaned manually** to record work done by hand.

The card follows your Home Assistant language, with Ukrainian and English available.

## Interrupted cleaning

- A step must reach `cleaning` before an automatic return or docking can complete it.
  If the robot stays at the dock or idle for 15 seconds after a start command,
  the queue pauses. **Resume** retries that step.
- A Valetudo `Low battery` error returns the interrupted step to the queue. Once the robot
  is docked, reports 100% and has cleared the error, it retries the whole step.
  **Pause** or **Home** stops the automatic retry. **Cancel** clears the queue.
- A room is marked clean only after every step for that room is done. **Mark done**
  can explicitly complete the current step.

## Pull request previews

The GitHub Actions comment on each PR links to Storybook and shows mobile screenshots
of the room picker, favorite editor and charging state. Each successful deployment updates
that comment and the same public Worker at
`https://ha-vacuum-scheduler-pr-<number>.<subdomain>.workers.dev`.
Closing or merging removes the screenshots and link, deletes the Worker and marks the deployment inactive.
Reopening the PR recreates it. Fork and Dependabot PRs only build the Storybook artifact.

To configure previews in your own repository, enable a workers.dev subdomain and add
these values under **Settings → Secrets and variables → Actions**.

- Set the repository variable `CLOUDFLARE_ACCOUNT_ID` to the account ID.
- Set the repository secret `CLOUDFLARE_API_TOKEN` to a token with **Workers Scripts → Edit**
  scoped to that account. Only the publish and cleanup step receives this token.

## Development

Python sources live in `custom_components/vacuum_scheduler/`. The Preact card and its
Storybook examples live in `frontend/`. Use Python 3.14, uv, Node.js 24 and pnpm 12.

```sh
uv sync --locked
uv run --locked ruff check custom_components tests
uv run --locked ruff format --check custom_components tests
uv run --locked python -m pytest -q tests
cd frontend
pnpm install --frozen-lockfile
pnpm check
pnpm story:build
pnpm exec playwright install --only-shell chromium
pnpm ui:check
cd ..
(cd custom_components/vacuum_scheduler && zip -r ../../vacuum-scheduler.zip . -x '*/__pycache__/*' '*.pyc')
```

To reproduce the PR screenshots locally, run `pnpm story:build` and
`node scripts/preview-screenshots.ts` in `frontend/` with Playwright Chromium installed.
The script uses mock data and writes PNGs to `dist-storybook/screenshots/`.

The card checks rebuild `custom_components/vacuum_scheduler/www/vacuum-scheduler-card.js`.
Commit the updated bundle with any frontend changes. For a manual install,
extract `vacuum-scheduler.zip` into `config/custom_components/vacuum_scheduler/` and restart HA.
Publishing a GitHub release attaches the HACS zip with the release version and the committed card.
