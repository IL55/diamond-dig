import { expect, test } from '@playwright/test';

for (const level of ['fireflies', 'butterflies', 'amoeba', 'magicWall']) {
  test(`level ${level} runs without errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`/?level=${level}`);
    const time = page.locator('#time');
    await expect(time).toHaveText(/\d+/);
    const start = Number(await time.textContent());
    await expect.poll(async () => Number(await time.textContent())).toBeLessThan(start);
    await expect(page.locator('#message')).toBeEmpty();
    expect(errors).toEqual([]);
  });
}
