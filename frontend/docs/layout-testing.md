# Layout Testing

These workflows use built Storybook from `dist-storybook/`. Playwright serves files through route interception without a local server.

## When to Build

Build Storybook after UI source changes, before running visual checks or dumps:

```sh
pnpm story:build
```

If `dist-storybook/` is already current, skip this.

## Visual Checks

Run the mobile interaction and layout checks against the built Storybook.

```sh
pnpm exec playwright install --only-shell chromium
pnpm ui:check
```

Generate the mobile screenshots used in PR previews.

```sh
node scripts/preview-screenshots.ts
```

Render the HTML report:

```sh
pnpm ui:inspect
```

The report is written to `playwright-report/`.

## Dump One Story

Use `story:dump` for focused inspection of one story:

```sh
pnpm story:dump \
  --story-id vacuum-scheduler-card--active-run \
  --mode light \
  --viewport 500x1200 \
  --out-dir artifacts/story-dump/active-run-light
```

Required flags:

- `--story-id`: Storybook story id.
- `--mode`: `light` or `dark`.
- `--viewport`: `WIDTHxHEIGHT`.
- `--out-dir`: directory for generated files.

Outputs:

- `screenshot.png`: cropped screenshot of the rendered story subject.
- `html.html`: HTML dump of the rendered story subject.
- `layout.json`: Chrome `DOMSnapshot.captureSnapshot` output plus metadata.

## Find Story Ids

Story ids live in `dist-storybook/index.json`.

```sh
node -e "const i=require('./dist-storybook/index.json'); console.log(Object.keys(i.entries).filter((id)=>i.entries[id].type==='story').join('\n'))"
```

## Reading Layout Dumps

`layout.json` stores native Chrome snapshot data:

- `snapshot.documents[0].layout.bounds`: absolute layout boxes.
- `snapshot.documents[0].layout.clientRects`: client rects.
- `snapshot.documents[0].layout.offsetRects`: offset rects.
- `snapshot.documents[0].layout.scrollRects`: scroll rects.
- `snapshot.documents[0].layout.paintOrders`: paint order.
- `snapshot.strings`: shared string table used by DOM and layout indexes.

Use the screenshot first for quick visual judgment. Use the layout snapshot when checking exact positions, sizes, wrapping, clipped text, or duplicated `data-layout-id` targets.

## Practical Loop

1. Change component/CSS.
2. Build Storybook if `dist-storybook/` is stale.
3. Dump the affected story at the target viewport.
4. Inspect `screenshot.png`.
5. Inspect `layout.json` if the issue is spacing, wrapping, clipping, or target identity.
6. Run `pnpm ui:check`.
