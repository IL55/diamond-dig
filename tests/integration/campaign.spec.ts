import { expect, test } from '@playwright/test';

test('the game starts at level 1 with three lives', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#level')).toHaveText('1/6');
  await expect(page.locator('#lives')).toHaveText('3');
});

test('losing every life ends the game, and Space starts a new one', async ({ page }) => {
  await page.goto('/?level=test');
  const lives = page.locator('#lives');
  const message = page.locator('#message');

  for (const left of ['2', '1']) {
    await expect(message).toBeEmpty();
    await page.keyboard.press('r');
    await expect(message).toContainText(`${left} left`);
    await expect(lives).toHaveText(left);
    await page.keyboard.press('Space');
  }
  await expect(message).toBeEmpty();
  await page.keyboard.press('r');
  await expect(message).toContainText('Game over');
  await page.keyboard.press('Space');
  await expect(message).toBeEmpty();
  await expect(lives).toHaveText('3');
});
