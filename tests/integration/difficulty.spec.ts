import { expect, type Page, test } from '@playwright/test';
import { startLevel } from './helpers/play';

const timeLeft = async (page: Page) => Number(await page.locator('#time').innerText());

test('arrows on the title screen choose the difficulty, which is remembered', async ({ page }) => {
  await page.goto('/');
  const screen = page.locator('#screen');
  await expect(screen).toContainText('Difficulty 1 of 5');
  const easiestTime = await timeLeft(page);
  await expect(page.locator('#diamonds')).toHaveText('0/9');
  await page.keyboard.press('ArrowLeft');
  await expect(screen).toContainText('Difficulty 1 of 5');
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await expect(screen).toContainText('Difficulty 5 of 5');
  expect(await timeLeft(page)).toBeLessThan(easiestTime);
  await expect(page.locator('#diamonds')).toHaveText('0/25');

  await page.reload();
  await expect(screen).toContainText('Difficulty 5 of 5');
  await page.keyboard.press('1');
  await expect(page.locator('#difficulty')).toHaveText('5');
});

test('arrows do not change the difficulty during a game', async ({ page }) => {
  await startLevel(page);
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('p');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('0');
  await expect(page.locator('#screen')).toContainText('Difficulty 1 of 5');
});
