import { expect, type Page, test } from '@playwright/test';
import { TILE } from '../../src/view/drawing/tile';
import { TICK_MS, pauseClock, zoomOf } from './helpers/canvas';
import { startLevel } from './helpers/play';

const FRAME_MS = 16;

/** In pixels before zooming. */
async function playerX(page: Page): Promise<number> {
  const x = await page.locator('#game').evaluate((canvas: HTMLCanvasElement) => {
    const { data, width } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
    let left = Infinity;
    let right = -Infinity;
    for (let i = 0; i < data.length; i += 4) {
      // The colour of the player's helmet.
      if (data[i] !== 255 || data[i + 1] !== 210 || data[i + 2] !== 63) continue;
      const x = (i / 4) % width;
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    return (left + right) / 2 / devicePixelRatio;
  });
  return x / (await zoomOf(page));
}

test.beforeEach(async ({ page }) => {
  await page.clock.install();
  await startLevel(page, 'test');
  await pauseClock(page);
});

test('the player slides between cells and stops exactly one cell further', async ({ page }) => {
  const start = await playerX(page);
  await page.keyboard.press('ArrowLeft');
  const positions: number[] = [];
  for (let time = 0; time < 3 * TICK_MS; time += FRAME_MS) {
    await page.clock.runFor(FRAME_MS);
    positions.push(Math.round(await playerX(page)));
  }

  expect(new Set(positions).size).toBeGreaterThan(5);
  expect(Math.abs(start - TILE - (await playerX(page)))).toBeLessThan(0.5);
  for (const position of positions) {
    expect(position).toBeLessThanOrEqual(Math.ceil(start) + 1);
    expect(position).toBeGreaterThanOrEqual(Math.floor(start) - TILE - 1);
  }
});

test('pausing freezes a movement halfway', async ({ page }) => {
  const start = await playerX(page);
  await page.keyboard.down('ArrowLeft');
  let distance = 0;
  for (let time = 0; time < 3 * TICK_MS && (distance < 8 || distance > 24); time += FRAME_MS) {
    await page.clock.runFor(FRAME_MS);
    distance = start - (await playerX(page));
  }
  expect(distance).toBeGreaterThanOrEqual(8);
  expect(distance).toBeLessThanOrEqual(24);

  await page.keyboard.press('p');
  const positions: number[] = [];
  for (let time = 0; time < 2 * TICK_MS; time += FRAME_MS) {
    await page.clock.runFor(FRAME_MS);
    positions.push(await playerX(page));
  }
  // Chrome may smooth the edges of a canvas differently after it has been read several times.
  expect(Math.max(...positions) - Math.min(...positions)).toBeLessThanOrEqual(1);
  expect(Math.abs(start - distance - positions[0]!)).toBeLessThanOrEqual(1);
});
