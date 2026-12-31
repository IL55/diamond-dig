import { type Browser, expect, type Page, test } from '@playwright/test';

// Creating a code can take 10 seconds when address services do not answer.
const CODE_TIMEOUT = { timeout: 15_000 };
const CODE = /^DD\d+\./;

test.setTimeout(90_000);

async function openPage(browser: Browser): Promise<Page> {
  const page = await (await browser.newContext()).newPage();
  await page.goto('/?level=testCoop');
  await expect(page.locator('#screen')).toContainText('Press O to play online');
  await page.keyboard.press('o');
  await expect(page.locator('#connect')).toBeVisible();
  return page;
}

async function connect(host: Page, guest: Page): Promise<void> {
  await host.locator('#connect-as-host').click();
  await expect(host.locator('#host-code')).toHaveValue(CODE, CODE_TIMEOUT);
  await guest.locator('#connect-as-guest').click();
  await guest.locator('#guest-input').fill(await host.locator('#host-code').inputValue());
  await guest.locator('#connect-reply').click();
  await expect(guest.locator('#guest-code')).toHaveValue(CODE, CODE_TIMEOUT);
  await host.locator('#host-input').fill(await guest.locator('#guest-code').inputValue());
  await host.locator('#connect-accept').click();
  for (const page of [host, guest]) await expect(page.locator('#connect')).toBeHidden({ timeout: 20_000 });
}

test('two browsers play and win a cave together', async ({ browser }) => {
  const [host, guest] = await Promise.all([openPage(browser), openPage(browser)]);
  await connect(host, guest);
  const both = [host, guest];
  for (const page of both) {
    await expect(page.locator('#screen')).toBeHidden();
    await expect(page.locator('#diamonds')).toHaveText('0/2');
  }

  await guest.keyboard.press('p');
  for (const page of both) await expect(page.locator('#screen-title')).toHaveText('Paused');
  await host.keyboard.press('Space');
  for (const page of both) await expect(page.locator('#screen')).toBeHidden();

  await guest.keyboard.down('a');
  for (const page of both) await expect(page.locator('#diamonds')).toHaveText('1/2');
  await host.keyboard.down('ArrowRight');
  for (const page of both) await expect(page.locator('#screen-title')).toHaveText('You won!');

  await guest.keyboard.up('a');
  await host.keyboard.up('ArrowRight');
  await guest.keyboard.press('Space');
  for (const page of both) await expect(page.locator('#diamonds')).toHaveText('0/2');

  await host.keyboard.press('p');
  await host.keyboard.press('0');
  await expect(host.locator('#screen-title')).toHaveText('Diamond Dig');
  await expect(guest.locator('#screen-title')).toHaveText('Connection lost');
  await guest.keyboard.press('0');
  await expect(guest.locator('#screen-title')).toHaveText('Diamond Dig');
});

test('the game continues with new codes after the guest has gone', async ({ browser }) => {
  const [host, guest, returned] = await Promise.all([openPage(browser), openPage(browser), openPage(browser)]);
  await connect(host, guest);
  await guest.keyboard.press('a');
  await expect(host.locator('#diamonds')).toHaveText('1/2');

  await guest.close();
  await expect(host.locator('#screen-title')).toHaveText('Connection lost', { timeout: 45_000 });
  await host.keyboard.press('Space');
  await connect(host, returned);

  for (const page of [host, returned]) {
    await expect(page.locator('#screen-title')).toHaveText('Paused');
    await expect(page.locator('#diamonds')).toHaveText('1/2');
  }
  await returned.keyboard.press('Space');
  await expect(host.locator('#screen')).toBeHidden();
});

test('a damaged code is explained, and Escape leads back', async ({ browser }) => {
  const page = await openPage(browser);
  await page.locator('#connect-as-guest').click();
  await page.locator('#guest-input').fill('DD1.broken');
  await page.locator('#connect-reply').click();
  await expect(page.locator('#connect-status')).toContainText('damaged or incomplete');
  await expect(page.locator('#connect-reply')).toBeEnabled();
  await page.keyboard.press('Escape');
  await expect(page.locator('#connect-choose')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#screen-title')).toHaveText('Diamond Dig');
});
