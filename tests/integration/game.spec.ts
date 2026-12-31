import { expect, test } from '@playwright/test';

test('the game page loads without errors and draws the cave', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    // Browsers ask for an icon by default; the game does not have one yet.
    if (message.type() === 'error' && !message.location().url.endsWith('/favicon.ico')) errors.push(message.text());
  });

  await page.goto('/');

  const drawnPixels = () =>
    page.locator('#game').evaluate((canvas: HTMLCanvasElement) => {
      const data = canvas.getContext('2d')!.getImageData(0, 0, canvas.width, canvas.height).data;
      return data.filter((value, i) => i % 4 === 3 && value > 0).length;
    });
  await expect.poll(drawnPixels).toBeGreaterThan(100);
  expect(errors).toEqual([]);
});
