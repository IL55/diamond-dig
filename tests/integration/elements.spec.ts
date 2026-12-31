import { expect, test } from '@playwright/test';
import { TICK_MS, pauseClock } from './helpers/canvas';

const KEYS = { u: 'ArrowUp', d: 'ArrowDown', l: 'ArrowLeft', r: 'ArrowRight' };

test('win a cave with slime and a growing wall', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.clock.install();
  await page.goto('/?level=testElements');
  await expect(page.locator('#screen')).toContainText('Press 1 for one player');
  await pauseClock(page);
  await page.keyboard.press('1');
  await page.clock.runFor(20);

  // By then the diamond has all but certainly passed through the slime.
  await page.clock.runFor(TICK_MS * 60);
  for (const move of 'ddrrrrdrrrrrdd') {
    await page.keyboard.press(KEYS[move as keyof typeof KEYS]);
    await page.clock.runFor(TICK_MS);
  }
  await page.clock.runFor(TICK_MS);
  await expect(page.locator('#diamonds')).toHaveText('1/1');
  await expect(page.locator('#screen')).toContainText('You won');
  expect(errors).toEqual([]);
});
