import { readFile } from 'node:fs/promises';
import path from 'node:path';

import type { BrowserContext, Route } from '@playwright/test';
import { lookup } from 'mrmime';

function mimeType(filePath: string): string {
  return lookup(filePath) ?? 'application/octet-stream';
}

async function fulfillFromDir(route: Route, root: string, origin: string): Promise<void> {
  const requestUrl = new URL(route.request().url());
  if (requestUrl.origin !== origin) {
    await route.abort();
    return;
  }

  const pathname = requestUrl.pathname === '/' ? '/index.html' : requestUrl.pathname;
  const filePath = path.resolve(root, `.${decodeURIComponent(pathname)}`);
  if (!filePath.startsWith(`${root}${path.sep}`)) {
    await route.fulfill({ body: 'forbidden', status: 403 });
    return;
  }

  try {
    await route.fulfill({
      body: await readFile(filePath),
      contentType: mimeType(filePath),
      status: 200,
    });
  } catch {
    await route.fulfill({ body: 'not found', status: 404 });
  }
}

export async function routeStaticStorybook(
  context: BrowserContext,
  root = path.resolve('dist-storybook'),
  origin = 'http://storybook.local',
): Promise<void> {
  await context.route('**/*', (route) => fulfillFromDir(route, root, origin));
}
