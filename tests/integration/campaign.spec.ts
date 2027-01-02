import { expect, test } from '@playwright/test';
import { startLevel } from './helpers/play';

test('the game starts at level 1 with three lives', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#level')).toHaveText('1/6');
  await expect(page.locator('#lives')).toHaveText('3');
});

test('losing every life ends the game, and Space starts a new one', async ({ page }) => {
  await startLevel(page, 'test');
  const lives = page.locator('#lives');
  const screen = page.locator('#screen');

  for (const left of ['2', '1']) {
    await expect(screen).toBeHidden();
    await page.keyboard.press('r');
    await expect(screen).toContainText(`Lives left: ${left}`);
    await expect(lives).toHaveText(left);
    await page.keyboard.press('Space');
  }
  await expect(screen).toBeHidden();
  await page.keyboard.press('r');
  await expect(screen).toContainText('Game over');
  await page.keyboard.press('Space');
  await expect(screen).toBeHidden();
  await expect(lives).toHaveText('3');
});
