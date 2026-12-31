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
  await expect(page.locator('#caves li')).toHaveCount(46);
  await expect(page.locator('#caves .completed')).toHaveText(['1✓ 120', '2✓ 40']);
  await expect(page.locator('#caves .open')).toHaveText(['3new']);
  await expect(page.locator('#caves .locked')).toHaveCount(43);
  await expect(page.locator('#caves [aria-current]')).toHaveText('3new');
});

test('plays a completed cave again, but not a locked one', async ({ page }) => {
  const selected = page.locator('#caves [aria-current]');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect(selected).toHaveText('3new');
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
