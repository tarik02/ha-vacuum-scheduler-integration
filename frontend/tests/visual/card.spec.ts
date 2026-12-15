import { test, expect } from '@playwright/test';
import { routeStaticStorybook } from '../../scripts/storybook-static-route.ts';

test.beforeEach(async ({ context, page }) => {
  await routeStaticStorybook(context);
  await page.setViewportSize({ width: 320, height: 820 });
  await page.goto(
    '/iframe.html?id=vacuum-scheduler-card--ukrainian&viewMode=story&globals=theme:dark',
  );
});

test('edit and delete a favorite on a narrow phone', async ({ page }) => {
  const card = page.locator('[data-layout-id="card-root"]');
  const button = (name: string) => card.getByRole('button', { name, exact: true });
  await button('Редагувати').click();
  await button('Редагувати «Після вечері»').click();
  const field = card.getByRole('textbox', { name: 'Назва сценарію' });
  await field.fill('Ввечері');
  await card.getByRole('button', { name: /Редагувати Кухня/ }).click();
  await card.getByText('Вологе', { exact: true }).click();
  await button('Застосувати').click();
  await button('Додати кімнати').click();
  await card.locator('.ha-vacuum-scheduler-picker-section button').first().click();
  await button('Переглянути план').click();
  await expect(field).toHaveValue('Ввечері');
  await expect(card.getByText(/Миття 1/).first()).toBeVisible();
  expect(await card.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true);
  await button('Зберегти').click();
  await expect(button('Запустити «Ввечері»')).toBeVisible();
  await button('Відкрити налаштування').click();
  await card.getByText('Загальні', { exact: true }).click();
  await button('Редагувати «Ввечері»').click();
  await button('Видалити сценарій').click();
  await button('Залишити').click();
  await button('Видалити сценарій').click();
  await card
    .getByRole('alertdialog')
    .getByRole('button', { name: 'Видалити', exact: true })
    .click();
  await button('Назад').click();
  await expect(button('Запустити «Помити кухню»')).toBeVisible();
  await expect(button('Запустити «Ввечері»')).toHaveCount(0);
});

test('commit hours and minutes independently and keep the last weekday', async ({ page }) => {
  const card = page.locator('[data-layout-id="card-root"]');
  await card.getByRole('button', { name: 'Відкрити налаштування' }).click();
  await card.getByRole('button', { name: 'Розклад', exact: true }).click();
  const row = card.locator('.ha-vacuum-scheduler-schedule-item').first();
  const hour = row.getByLabel('Година', { exact: true });
  const minute = row.getByLabel('Хвилина', { exact: true });
  await hour.fill('07');
  await hour.press('Enter');
  await expect(hour).toHaveValue('07');
  await minute.fill('45');
  await minute.blur();
  await expect(minute).toHaveValue('45');
  await card.getByText('Загальні', { exact: true }).click();
  await card.getByRole('button', { name: 'Розклад', exact: true }).click();
  await expect(hour).toHaveValue('07');
  await expect(minute).toHaveValue('45');
  const saturday = card
    .locator('.ha-vacuum-scheduler-schedule-item')
    .nth(1)
    .getByText('Сб', { exact: true });
  await saturday.click();
  await expect(saturday).toHaveAttribute('aria-pressed', 'true');
});
