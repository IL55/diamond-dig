import { expect, test } from '@playwright/test';
import { countPixels } from './helpers/canvas';
import { startLevel } from './helpers/play';

const YELLOW: [number, number, number] = [255, 210, 63];
const BLUE: [number, number, number] = [79, 195, 247];

test('two players win only when both reach the exit', async ({ page }) => {
  await startLevel(page, 'testCoop', 2);
  await page.keyboard.down('d');
  await page.keyboard.press('ArrowLeft', { delay: 200 });
  await expect(page.locator('#diamonds')).toHaveText('2/2');
  await expect.poll(() => countPixels(page, YELLOW)).toBe(0);
  await expect(page.locator('#screen')).toBeHidden();

  await page.keyboard.down('ArrowLeft');
  await expect(page.locator('#screen')).toContainText('You won');
});

test('pressing 2 starts the co-op levels, with both players in view', async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 400 });
  await startLevel(page, undefined, 2);
  await expect(page.locator('#level')).toHaveText('1/3');
  await expect.poll(() => countPixels(page, YELLOW)).toBeGreaterThan(100);
  await expect.poll(() => countPixels(page, BLUE)).toBeGreaterThan(100);
});

test('after game over, Esc leads back to the choice of players', async ({ page }) => {
  await startLevel(page, 'testCoop', 2);
  for (let life = 0; life < 3; life++) {
    await expect(page.locator('#screen')).toBeHidden();
    await page.keyboard.press('r');
    await expect(page.locator('#screen')).toBeVisible();
    if (life < 2) await page.keyboard.press('Space');
  }
  await expect(page.locator('#screen')).toContainText('Game over');
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen')).toContainText('Press 1 for one player');
});
