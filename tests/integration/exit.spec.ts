import { expect, type Page, test } from '@playwright/test';
import { startLevel } from './helpers/play';

const TICK_MS = 125;
const TILE = 32;
const EXIT = { x: 5, y: 3 };
const CAVE = { width: 8, height: 5 };

function exitColour(page: Page): Promise<string> {
  return page.locator('#game').evaluate(
    (canvas: HTMLCanvasElement, { TILE, EXIT, CAVE }) => {
      const left = (canvas.clientWidth - CAVE.width * TILE) / 2;
      const top = (canvas.clientHeight - CAVE.height * TILE) / 2;
      const x = (left + (EXIT.x + 0.5) * TILE) * devicePixelRatio;
      const y = (top + (EXIT.y + 0.5) * TILE) * devicePixelRatio;
      return canvas.getContext('2d')!.getImageData(x, y, 1, 1).data.join();
    },
    { TILE, EXIT, CAVE },
  );
}

async function coloursDuring(page: Page, ticks: number): Promise<Set<string>> {
  const colours = new Set<string>();
  for (let tick = 0; tick < ticks; tick++) {
    await page.clock.runFor(TICK_MS);
    colours.add(await exitColour(page));
  }
  return colours;
}

test('the exit starts blinking when it opens', async ({ page }) => {
  await page.clock.install();
  await startLevel(page, 'test');
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);

  const closed = await coloursDuring(page, 10);
  expect(closed.size).toBe(1);

  await page.keyboard.press('Shift+ArrowRight');
  await page.clock.runFor(2 * TICK_MS);
  await expect(page.locator('#diamonds')).toHaveText('1/1');

  const open = await coloursDuring(page, 10);
  expect(open.size).toBe(2);
  expect(open).not.toContain([...closed][0]);
});
