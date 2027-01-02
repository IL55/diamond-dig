import { expect, type Page, test } from '@playwright/test';
import { TICK_MS, pauseClock } from './helpers/canvas';

const KEY = 'diamond-dig-progress';
const FIREFLIES_SOLUTION = 'dddrrdddrrrrrurrrrrruuuuldddrdd';
const ARROWS: Record<string, string> = { u: 'ArrowUp', d: 'ArrowDown', l: 'ArrowLeft', r: 'ArrowRight' };

async function openWith(page: Page, saved: string): Promise<void> {
  await page.goto('/');
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [KEY, saved]);
  await page.reload();
  await expect(page.locator('#screen')).toContainText('Press 1 for one player');
}

const progress = (bestScores: Record<string, number>) => JSON.stringify({ version: 1, bestScores });

test('winning a cave unlocks the next one, also after a reload', async ({ page }) => {
  await page.clock.install();
  await openWith(page, progress({ first: 120 }));
  await expect(page.locator('#screen')).toContainText('Continue with cave 2 of 6');
  await pauseClock(page);
  await page.keyboard.press('1');
  await page.clock.runFor(20);
  for (const move of FIREFLIES_SOLUTION) {
    await page.keyboard.press(ARROWS[move]!);
    await page.clock.runFor(TICK_MS);
  }
  await page.clock.runFor(TICK_MS);
  await expect(page.locator('#screen')).toContainText('Level complete!');

  await page.clock.resume();
  await page.reload();
  await expect(page.locator('#screen')).toContainText('Continue with cave 3 of 6');
  await page.keyboard.press('1');
  await expect(page.locator('#level')).toHaveText('3/6');
});

test('losing all lives keeps the cave unlocked', async ({ page }) => {
  await openWith(page, progress({ first: 120, fireflies: 40 }));
  await page.keyboard.press('1');
  for (let life = 0; life < 3; life++) {
    await expect(page.locator('#screen')).toBeHidden();
    await page.keyboard.press('r');
    await expect(page.locator('#screen')).toBeVisible();
    await page.keyboard.press('Space');
  }
  await expect(page.locator('#level')).toHaveText('3/6');
  await expect(page.locator('#lives')).toHaveText('3');
});

test('progress is erased only after a confirmation', async ({ page }) => {
  await openWith(page, progress({ first: 120 }));
  await page.keyboard.press('e');
  await expect(page.locator('#screen')).toContainText('Erase progress?');
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen')).toContainText('Continue with cave 2 of 6');

  await page.keyboard.press('e');
  await page.keyboard.press('y');
  await expect(page.locator('#screen')).not.toContainText('Continue');
  await page.reload();
  await expect(page.locator('#level')).toHaveText('1/6');
});

test('damaged progress does not stop the game', async ({ page }) => {
  await openWith(page, '{"version":1,"bestSc');
  await page.keyboard.press('1');
  await expect(page.locator('#level')).toHaveText('1/6');
  await expect(page.locator('#screen')).toBeHidden();
});

test('the game works when storage is blocked', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new DOMException('blocked', 'SecurityError');
      },
    });
  });
  await page.goto('/');
  await expect(page.locator('#screen')).toContainText('Press 1 for one player');
  await page.keyboard.press('1');
  await expect(page.locator('#screen')).toBeHidden();
});

test('after game over, a new game starts at the same cave, also after a reload', async ({ page }) => {
  await openWith(page, JSON.stringify({ version: 1, bestScores: { first: 120, fireflies: 40 }, lastWon: 'fireflies' }));
  await page.keyboard.press('c');
  await expect(page.locator('#screen-title')).toHaveText('Choose a cave');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Space');
  await expect(page.locator('#level')).toHaveText('2/6');
  const timeLimit = await page.locator('#time').innerText();
  await expect(page.locator('#time')).not.toHaveText(timeLimit);
  for (let life = 3; life > 0; life--) {
    await expect(page.locator('#screen')).toBeHidden();
    await page.keyboard.press('r');
    await expect(page.locator('#screen')).toBeVisible();
    if (life > 1) await page.keyboard.press('Space');
  }
  await expect(page.locator('#screen-title')).toHaveText('Game over');
  await page.keyboard.press('0');
  await expect(page.locator('#screen')).toContainText('Continue with cave 2 of 6');

  await page.reload();
  await expect(page.locator('#screen')).toContainText('Continue with cave 2 of 6');
  await page.keyboard.press('1');
  await expect(page.locator('#level')).toHaveText('2/6');
});
