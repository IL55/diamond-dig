import { expect, test } from '@playwright/test';

const PAGE = '/tools/connection-test.html';
// Creating a code can take 10 seconds when address services do not answer.
const CODE_TIMEOUT = { timeout: 15_000 };

test('two pages connect with copied codes and exchange messages', async ({ browser }) => {
  test.setTimeout(60_000);
  const host = await (await browser.newContext()).newPage();
  const guest = await (await browser.newContext()).newPage();
  await Promise.all([host.goto(PAGE), guest.goto(PAGE)]);

  await host.locator('#host').click();
  await expect(host.locator('#invite')).toHaveValue(/^BDTEST-/, CODE_TIMEOUT);

  await guest.locator('#guest').click();
  await guest.locator('#inviteIn').fill(await host.locator('#invite').inputValue());
  await guest.locator('#makeReply').click();
  await expect(guest.locator('#reply')).toHaveValue(/^BDTEST-/, CODE_TIMEOUT);

  await host.locator('#replyIn').fill(await guest.locator('#reply').inputValue());
  await host.locator('#connect').click();
  await expect(host.locator('#status')).toContainText('CONNECTED', { timeout: 15_000 });
  await expect(guest.locator('#status')).toContainText('CONNECTED');

  await host.locator('#msg').fill('hello');
  await host.locator('#send').click();
  await expect(guest.locator('#log')).toContainText('Friend: hello');
  await guest.locator('#msg').fill('hi');
  await guest.locator('#send').click();
  await expect(host.locator('#log')).toContainText('Friend: hi');
});

test('a damaged code gives a clear error', async ({ page }) => {
  await page.goto(PAGE);
  await page.locator('#guest').click();
  await page.locator('#inviteIn').fill('BDTEST-broken');
  await page.locator('#makeReply').click();
  await expect(page.locator('#status')).toContainText('damaged or incomplete');
});
