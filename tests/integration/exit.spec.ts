import { expect, type Page, test } from '@playwright/test';
import { TICK_MS, cellColour, countPixels, pauseClock } from './helpers/canvas';
import { startLevel } from './helpers/play';

const LIT_GREEN: [number, number, number] = [46, 204, 113];

async function coloursDuring(page: Page, ticks: number): Promise<Set<string>> {
  const colours = new Set<string>();
  for (let tick = 0; tick < ticks; tick++) {
    await page.clock.runFor(TICK_MS);
    colours.add(await cellColour(page, { x: 5, y: 3 }, { width: 8, height: 5 }));
  }
  return colours;
}

test('the exit starts blinking when it opens', async ({ page }) => {
  await page.clock.install();
  await startLevel(page, 'test');
  await pauseClock(page);

  const closed = await coloursDuring(page, 10);
  expect(closed.size).toBe(1);

  await page.keyboard.press('Shift+ArrowRight');
  await page.clock.runFor(2 * TICK_MS);
  await expect(page.locator('#diamonds')).toHaveText('1/1');

  const open = await coloursDuring(page, 10);
  expect(open.size).toBe(2);
  expect(open).not.toContain([...closed][0]);
});

test('a blinking arrow points to an open exit that is off screen', async ({ page }) => {
  await page.setViewportSize({ width: 260, height: 400 });
  await page.clock.install();
  await startLevel(page, 'testExtraLife');
  await pauseClock(page);
  expect(await countPixels(page, LIT_GREEN)).toBe(0);

  await page.keyboard.press('Shift+ArrowRight');
  const counts: number[] = [];
  for (let tick = 0; tick < 10; tick++) {
    await page.clock.runFor(TICK_MS);
    counts.push(await countPixels(page, LIT_GREEN));
  }
  expect(Math.max(...counts)).toBeGreaterThan(100);
  expect(counts.slice(1)).toContain(0);
});
