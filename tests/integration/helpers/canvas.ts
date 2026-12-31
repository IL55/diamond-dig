import type { Page } from '@playwright/test';
import { TICKS_PER_SECOND } from '../../../src/state/constants';
import { TILE } from '../../../src/view/drawing/tile';
import { zoomFor } from '../../../src/view/drawing/zoom';

export const TICK_MS = Math.ceil(1000 / TICKS_PER_SECOND);

export async function pauseClock(page: Page): Promise<void> {
  await page.clock.pauseAt((await page.evaluate(() => Date.now())) + 1000);
}

export async function zoomOf(page: Page): Promise<number> {
  return zoomFor(
    await page.locator('#game').evaluate(({ clientWidth, clientHeight }) => ({ width: clientWidth, height: clientHeight })),
  );
}

/** Only for caves that fit on the screen. */
export async function cellColour(
  page: Page,
  cell: { x: number; y: number },
  cave: { width: number; height: number },
): Promise<string> {
  return page.locator('#game').evaluate(
    (canvas: HTMLCanvasElement, { cell, cave, tile }) => {
      const x = (canvas.clientWidth - cave.width * tile) / 2 + (cell.x + 0.5) * tile;
      const y = (canvas.clientHeight - cave.height * tile) / 2 + (cell.y + 0.5) * tile;
      const ctx = canvas.getContext('2d')!;
      return ctx.getImageData(x * devicePixelRatio, y * devicePixelRatio, 1, 1).data.join();
    },
    { cell, cave, tile: TILE * (await zoomOf(page)) },
  );
}

export function countPixels(page: Page, colour: [number, number, number]): Promise<number> {
  return page.locator('#game').evaluate((canvas: HTMLCanvasElement, [r, g, b]) => {
    const { data } = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height);
    let count = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i] === r && data[i + 1] === g && data[i + 2] === b) count++;
    return count;
  }, colour);
}
