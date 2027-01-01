import { expect, type Page, test } from '@playwright/test';
import { startLevel } from './helpers/play';

const timeLeft = async (page: Page) => Number(await page.locator('#time').innerText());

test('arrows on the title screen choose the difficulty, which is remembered', async ({ page }) => {
  await page.goto('/');
  const screen = page.locator('#screen');
  await expect(screen).toContainText('Difficulty 1 of 5');
  const easiestTime = await timeLeft(page);
  await page.keyboard.press('ArrowLeft');
  await expect(screen).toContainText('Difficulty 1 of 5');
  for (let i = 0; i < 5; i++) await page.keyboard.press('ArrowRight');
  await expect(screen).toContainText('Difficulty 5 of 5');
  expect(await timeLeft(page)).toBeLessThan(easiestTime);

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

test('the hardest difficulty runs faster', async ({ page }) => {
  const secondsIn = async (ms: number) => {
    const before = await timeLeft(page);
    await page.clock.runFor(ms);
    return before - (await timeLeft(page));
  };
  await page.clock.install();
  await startLevel(page, 'masterpiece');
  const easiest = await secondsIn(10_000);
  await page.keyboard.press('p');
  await page.keyboard.press('0');
  for (let i = 0; i < 4; i++) await page.keyboard.press('ArrowRight');
  await page.keyboard.press('1');
  await expect(page.locator('#screen')).toBeHidden();
  expect((await secondsIn(10_000)) / easiest).toBeGreaterThan(1.3);
});
