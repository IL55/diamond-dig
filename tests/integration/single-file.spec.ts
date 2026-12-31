import { expect, test } from '@playwright/test';

test('the single-file version plays from disk without other files', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  const file = new URL('../../dist/boulder-dash.html', import.meta.url).href;

  await page.goto(`${file}?level=test`);
  await expect(page.locator('#screen')).toContainText('Press 1 for one player');
  await page.keyboard.press('Space');
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#screen')).toContainText('You won');
  expect(requests).toEqual([`${file}?level=test`]);
});
