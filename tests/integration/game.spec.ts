import { expect, type Page, test } from '@playwright/test';
import { startLevel, winTestLevel } from './helpers/play';

const screen = (page: Page) => page.locator('#screen');

test('the game page loads without errors and draws the cave', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (entry) => {
    // Browsers ask for an icon by default; the game does not have one yet.
    if (entry.type() === 'error' && !entry.location().url.endsWith('/favicon.ico')) errors.push(entry.text());
  });

  await page.goto('/');

  const colours = () =>
    page.locator('#game').evaluate((canvas: HTMLCanvasElement) => {
      const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
      return new Set(new Uint32Array(data.buffer)).size;
    });
  await expect.poll(colours).toBeGreaterThan(10);
  await expect(page.locator('#diamonds')).toHaveText('0/12');
  expect(errors).toEqual([]);
});

test('win a level with the keyboard, then play again', async ({ page }) => {
  await startLevel(page, 'test');
  await expect(page.locator('#diamonds')).toHaveText('0/1');
  await winTestLevel(page);
  await expect(page.locator('#diamonds')).toHaveText('1/1');
  await expect(page.locator('#score')).toHaveText('10');

  await page.keyboard.press('Space');
  await expect(screen(page)).toBeHidden();
  await expect(page.locator('#diamonds')).toHaveText('0/1');
  await expect(page.locator('#score')).toHaveText('0');
  await winTestLevel(page);
});

test('grab a diamond with Shift without moving', async ({ page }) => {
  await startLevel(page, 'test');
  await expect(page.locator('#diamonds')).toHaveText('0/1');
  await page.keyboard.down('Shift');
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#diamonds')).toHaveText('1/1');
  await page.waitForTimeout(400); // Long enough to reach the exit if the player were moving.
  await expect(screen(page)).toBeHidden();
  await page.keyboard.up('Shift');
  await expect(screen(page)).toContainText('You won');
});

test('lose a level under a falling boulder', async ({ page }) => {
  await startLevel(page, 'test');
  await expect(page.locator('#diamonds')).toHaveText('0/1');
  // Dig out the dirt that holds the boulder, then step back down below it.
  await page.keyboard.press('ArrowUp');
  await page.waitForTimeout(400); // About three ticks.
  await expect(screen(page)).toBeHidden();
  await page.keyboard.press('ArrowDown');
  await expect(screen(page)).toContainText('You lost');
});

test('the canvas follows the window size', async ({ page }) => {
  await page.goto('/');
  for (const width of [1000, 600]) {
    await page.setViewportSize({ width, height: 500 });
    await expect.poll(() => page.locator('#game').evaluate((c: HTMLCanvasElement) => c.width / devicePixelRatio)).toBe(width);
  }
});
