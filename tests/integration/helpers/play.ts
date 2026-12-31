import { expect, type Page } from '@playwright/test';

/** Wins the level at /?level=test by holding the right arrow key. */
export async function winTestLevel(page: Page): Promise<void> {
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#message')).toContainText('You won');
  await page.keyboard.up('ArrowRight');
}
