import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';

import { routeStaticStorybook } from './storybook-static-route.ts';

const directory = 'dist-storybook/screenshots';
await mkdir(directory, { recursive: true });

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
    locale: 'uk-UA',
    timezoneId: 'Europe/Kyiv',
    reducedMotion: 'reduce',
  });
  await routeStaticStorybook(context);
  const page = await context.newPage();
  const card = page.locator('[data-layout-id="card-root"]');
  const capture = async (name: string) => {
    await page.evaluate(() => document.fonts.ready);
    await card.screenshot({
      path: `${directory}/${name}.png`,
      animations: 'disabled',
      caret: 'hide',
    });
  };
  const story = 'http://storybook.local/iframe.html?viewMode=story&id=vacuum-scheduler-card--';
  await page.goto(story + 'ukrainian');
  const edit = card.getByRole('button', { name: 'Редагувати', exact: true });
  await edit.waitFor();
  await capture('rooms');
  await edit.click();
  await card.getByRole('button', { name: 'Редагувати «Після вечері»' }).click();
  await card.getByRole('textbox', { name: 'Назва сценарію' }).waitFor();
  await capture('favorite');

  await page.goto(story + 'charging&globals=theme:dark');
  await card.getByText('Чекаю на повний заряд', { exact: false }).waitFor();
  await capture('charging');
} finally {
  await browser.close();
}
