import { expect, test } from '@playwright/test';
import { TICK_MS, cellColour, pauseClock } from './helpers/canvas';
import { startLevel } from './helpers/play';

test('an extra life floods the empty cells for a moment', async ({ page }) => {
  const colour = () => cellColour(page, { x: 8, y: 1 }, { width: 14, height: 4 });
  await page.clock.install();
  await startLevel(page, 'testExtraLife');
  await pauseClock(page);
  const before = await colour();

  await page.keyboard.press('Shift+ArrowRight');
  await page.clock.runFor(5 * TICK_MS);
  await expect(page.locator('#lives')).toHaveText('4');
  expect(await colour()).not.toBe(before);

  await page.clock.runFor(30 * TICK_MS);
  expect(await colour()).toBe(before);
  await expect(page.locator('#lives')).toHaveText('4');
});
