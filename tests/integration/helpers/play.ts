import { expect, type Page } from '@playwright/test';

export async function startLevel(page: Page, level?: string): Promise<void> {
  await page.goto(level ? `/?level=${level}` : '/');
  await expect(page.locator('#screen')).toContainText('Press Space to start');
  await page.keyboard.press('Space');
  await expect(page.locator('#screen')).toBeHidden();
}

export async function winTestLevel(page: Page): Promise<void> {
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#screen')).toContainText('You won');
  await page.keyboard.up('ArrowRight');
}
