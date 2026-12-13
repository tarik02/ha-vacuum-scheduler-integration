import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { choice, map, object, option, string } from '@optique/core';
import { run } from '@optique/run';
import { chromium, type Page } from '@playwright/test';

import { routeStaticStorybook } from './storybook-static-route.ts';

const STORYBOOK_ORIGIN = 'http://storybook.local';
const SUBJECT_SELECTOR = '[data-story-stage], .story-scope, #storybook-root';
const STYLE_KEYS = [
  'display',
  'position',
  'width',
  'height',
  'padding',
  'margin',
  'font-size',
  'font-family',
  'font-weight',
  'line-height',
  'color',
  'background-color',
] as const;

const cli = object({
  outDir: option('--out-dir', string({ metavar: 'DIR' }), {
    description: 'Output directory.',
  }),
  storyId: option('--story-id', string({ metavar: 'STORY_ID' }), {
    description: 'Storybook story id.',
  }),
  mode: option('--mode', choice(['light', 'dark'] as const, { metavar: 'MODE' }), {
    description: 'Theme mode.',
  }),
  viewport: map(
    option('--viewport', string({ metavar: 'WIDTHxHEIGHT', pattern: /^\d+x\d+$/ }), {
      description: 'Viewport size.',
    }),
    (value) => {
      const [width, height] = value.split('x').map(Number);
      return { height, width };
    },
  ),
});

interface DumpOptions {
  mode: 'light' | 'dark';
  outDir: string;
  storyId: string;
  viewport: { height: number; width: number };
}

interface OutputPaths {
  htmlPath: string;
  layoutPath: string;
  screenshotPath: string;
}

function storyUrl(storyId: string, theme: 'light' | 'dark'): string {
  const url = new URL('/iframe.html', STORYBOOK_ORIGIN);
  url.searchParams.set('id', storyId);
  url.searchParams.set('globals', `theme:${theme}`);
  return url.toString();
}

function parseOptions(): DumpOptions {
  return run(cli, {
    help: 'option',
    programName: 'dump-storybook-story',
    showChoices: true,
  });
}

async function captureLayout(page: Page) {
  const session = await page.context().newCDPSession(page);
  try {
    return await session.send('DOMSnapshot.captureSnapshot', {
      computedStyles: [...STYLE_KEYS],
      includeDOMRects: true,
      includePaintOrder: true,
    });
  } finally {
    await session.detach();
  }
}

function htmlDump(root: Element): string {
  const clone = root.cloneNode(true) as Element;
  const copyShadow = (source: Element, target: Element): void => {
    if (source.shadowRoot) {
      const template = document.createElement('template');
      template.setAttribute('shadowrootmode', 'open');
      template.innerHTML = source.shadowRoot.innerHTML;
      target.append(template);
    }

    for (let index = 0; index < source.children.length; index += 1) {
      const sourceChild = source.children.item(index);
      const targetChild = target.children.item(index);
      if (sourceChild && targetChild) copyShadow(sourceChild, targetChild);
    }
  };

  copyShadow(root, clone);
  return clone.outerHTML;
}

async function writeArtifacts(
  paths: OutputPaths,
  options: DumpOptions,
  layout: Awaited<ReturnType<typeof captureLayout>>,
  html: string,
  url: string,
): Promise<void> {
  await Promise.all([
    writeFile(
      paths.layoutPath,
      JSON.stringify(
        {
          snapshot: layout,
          screenshotPath: paths.screenshotPath,
          storyId: options.storyId,
          mode: options.mode,
          url,
          viewport: options.viewport,
        },
        null,
        2,
      ),
    ),
    writeFile(paths.htmlPath, html),
  ]);
}

async function main(): Promise<void> {
  const options = parseOptions();
  const outDir = path.resolve(options.outDir);
  await mkdir(outDir, { recursive: true });

  const browser = await chromium.launch();
  try {
    const context = await browser.newContext({ viewport: options.viewport });
    await routeStaticStorybook(context);

    const page = await context.newPage();
    const url = storyUrl(options.storyId, options.mode);
    await page.goto(url, { waitUntil: 'networkidle' });

    const subject = page.locator(SUBJECT_SELECTOR).first();
    await subject.waitFor({ state: 'visible', timeout: 30_000 });

    const screenshotPath = path.join(outDir, 'screenshot.png');
    const layoutPath = path.join(outDir, 'layout.json');
    const htmlPath = path.join(outDir, 'html.html');
    const paths = { htmlPath, layoutPath, screenshotPath };

    await subject.screenshot({ animations: 'disabled', caret: 'hide', path: screenshotPath });

    const [layout, html] = await Promise.all([captureLayout(page), subject.evaluate(htmlDump)]);

    await writeArtifacts(paths, options, layout, html, url);

    process.stdout.write(JSON.stringify(paths, null, 2));
    process.stdout.write('\n');
  } finally {
    await browser.close();
  }
}

await main();
