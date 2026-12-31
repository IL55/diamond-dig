import { expect, type Page, test } from '@playwright/test';
import { TICK_MS } from './helpers/canvas';
import { startLevel } from './helpers/play';

async function loosenBoulderAbovePlayer(page: Page): Promise<void> {
  await page.clock.install();
  await startLevel(page, 'test');
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
  await page.keyboard.press('Shift+ArrowUp');
  await page.clock.runFor(TICK_MS);
}

test('a player has time to step away from a loosened boulder', async ({ page }) => {
  await loosenBoulderAbovePlayer(page);
  await page.clock.runFor(2 * TICK_MS);
  await expect(page.locator('#screen')).toBeHidden();
  await page.keyboard.press('ArrowLeft');
  await page.clock.runFor(10 * TICK_MS);
  await expect(page.locator('#screen')).toBeHidden();
  await expect(page.locator('#lives')).toHaveText('3');
});

test('a loosened boulder kills a player who stays below it', async ({ page }) => {
  await loosenBoulderAbovePlayer(page);
  await page.clock.runFor(6 * TICK_MS);
  await expect(page.locator('#lives')).toHaveText('2');
  await expect(page.locator('#screen')).toBeHidden();
  await page.clock.runFor(10 * TICK_MS);
  await expect(page.locator('#screen')).toContainText('You lost a life');
});
