import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const bestScores = { first: 120, fireflies: 40 };
    localStorage.setItem('diamond-dig-progress', JSON.stringify({ version: 1, bestScores }));
  });
  await page.goto('/');
  await expect(page.locator('#screen')).toContainText('Press C to choose a cave');
  await page.keyboard.press('c');
  await expect(page.locator('#screen-title')).toHaveText('Choose a cave');
});

test('shows all caves and selects the next one to play', async ({ page }) => {
  await expect(page.locator('#caves li')).toHaveCount(90);
  await expect(page.locator('#caves .completed')).toHaveText(['1✓ 120', '2✓ 40']);
  await expect(page.locator('#caves .open')).toHaveText(['3new', ...Array(5).fill('1new')]);
  await expect(page.locator('#caves .locked')).toHaveCount(82);
  await expect(page.locator('#caves [aria-current]')).toHaveText('3new');
});

test('plays a completed cave again, but not a locked one', async ({ page }) => {
  const selected = page.locator('#caves [aria-current]');
  await page.keyboard.press('ArrowRight');
  await expect(selected).toHaveText('1new');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(selected).toHaveText('2✓ 40');
  await page.keyboard.press('Space');
  await expect(page.locator('#screen')).toBeHidden();
  await expect(page.locator('#level')).toHaveText('2/6');
});

test('Escape leads back to the title', async ({ page }) => {
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen-title')).toHaveText('Diamond Dig');
  await expect(page.locator('#caves')).toBeHidden();
});

test('a new series can be started, then left for a two-player game', async ({ page }) => {
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Space');
  await expect(page.locator('#level')).toHaveText('1/20');
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen')).toContainText('0 for the main menu');
  await page.keyboard.press('0');
  await expect(page.locator('#screen-title')).toHaveText('Diamond Dig');
  await page.keyboard.press('2');
  await expect(page.locator('#screen')).toBeHidden();
  await expect(page.locator('#level')).toHaveText('1/12');
});

test('co-op progress is kept, and a co-op cave can be chosen', async ({ page }) => {
  await page.evaluate(() => {
    const bestScores = { coopDig: 120, coopOpenDoor: 90 };
    localStorage.setItem('diamond-dig-coop-progress', JSON.stringify({ version: 1, bestScores }));
  });
  await page.reload();
  await expect(page.locator('#screen')).toContainText('Two players: Continue with cave 3 of 12');
  await page.keyboard.press('2');
  await expect(page.locator('#level')).toHaveText('3/12');

  await page.reload();
  await page.keyboard.press('c');
  for (let press = 0; press < 12; press++) await page.keyboard.press('ArrowDown');
  await expect(page.locator('#caves [aria-current]')).toHaveText('1✓ 120');
  await page.keyboard.press('Space');
  await expect(page.locator('#level')).toHaveText('1/12');
  await expect(page.locator('#screen')).toBeHidden();
});
