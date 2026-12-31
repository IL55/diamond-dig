import { expect, test } from '@playwright/test';
import { startLevel } from './helpers/play';

for (const level of ['fireflies', 'butterflies', 'amoeba', 'magicWall', 'finale', 'lastOrbit', 'masterpiece']) {
  test(`level ${level} runs without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await startLevel(page, level);
    const time = page.locator('#time');
    await expect(time).toHaveText(/\d+/);
    const start = Number(await time.textContent());
    await expect.poll(async () => Number(await time.textContent())).toBeLessThan(start);
    await expect(page.locator('#screen')).toBeHidden();
    expect(errors).toEqual([]);
  });
}
