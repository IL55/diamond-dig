import { expect, type Page, test } from '@playwright/test';
import { startLevel } from './helpers/play';

async function expectTimeStopped(page: Page): Promise<void> {
  const time = await page.locator('#time').textContent();
  await page.waitForTimeout(1500);
  await expect(page.locator('#time')).toHaveText(time!);
}

test('the title screen shows the controls and time does not run', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#screen-title')).toHaveText('Boulder Dash');
  await expect(page.locator('#controls')).toBeVisible();
  await expectTimeStopped(page);
});

for (const key of ['p', 'Escape']) {
  test(`${key} pauses and resumes`, async ({ page }) => {
    await startLevel(page, 'test');
    await page.keyboard.press(key);
    await expect(page.locator('#screen-title')).toHaveText('Paused');
    await page.keyboard.press('ArrowRight');
    await expectTimeStopped(page);
    await page.keyboard.press(key);
    await expect(page.locator('#screen')).toBeHidden();
    await page.waitForTimeout(400);
    await expect(page.locator('#diamonds')).toHaveText('0/1');
  });
}

test('hiding the tab pauses the game', async ({ page }) => {
  await startLevel(page, 'test');
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { value: true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('#screen-title')).toHaveText('Paused');
});
