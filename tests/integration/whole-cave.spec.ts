import { expect, type Page, test } from '@playwright/test';
import { countPixels } from './helpers/canvas';
import { startLevel } from './helpers/play';

const HELMET: [number, number, number] = [255, 210, 63];

const helmetSize = (page: Page) => countPixels(page, HELMET);

test('V switches to the whole cave and back, and the choice is remembered', async ({ page }) => {
  await startLevel(page, 'masterpiece');
  await expect.poll(() => helmetSize(page)).toBeGreaterThan(0);
  const closeUp = await helmetSize(page);

  await page.keyboard.press('v');
  await expect.poll(() => helmetSize(page)).toBeLessThan(closeUp * 0.6);

  await startLevel(page, 'masterpiece');
  await expect.poll(() => helmetSize(page)).toBeGreaterThan(0);
  expect(await helmetSize(page)).toBeLessThan(closeUp * 0.6);

  await page.keyboard.press('v');
  await expect.poll(() => helmetSize(page)).toBeGreaterThan(closeUp * 0.8);
});
