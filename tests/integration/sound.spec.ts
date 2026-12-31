import { expect, type Page, test } from '@playwright/test';

declare global {
  interface Window {
    soundsStarted: number;
    audioContexts: number;
  }
}

/** Counts sounds, because tests cannot listen to them. */
async function countSounds(page: Page): Promise<void> {
  await page.addInitScript(() => {
    window.soundsStarted = 0;
    window.audioContexts = 0;
    for (const type of [OscillatorNode, AudioBufferSourceNode]) {
      const start = type.prototype.start;
      type.prototype.start = function (this: AudioScheduledSourceNode, ...args: [number?]) {
        window.soundsStarted++;
        start.apply(this, args);
      };
    }
    window.AudioContext = class extends AudioContext {
      constructor() {
        super();
        window.audioContexts++;
      }
    };
  });
}

async function winTestLevel(page: Page): Promise<void> {
  await page.keyboard.down('ArrowRight');
  await expect(page.locator('#message')).toContainText('You won');
  await page.keyboard.up('ArrowRight');
}

test('sound starts with the first key press', async ({ page }) => {
  await countSounds(page);
  await page.goto('/?level=test');
  await expect(page.locator('#sound')).toHaveText('on');
  expect(await page.evaluate(() => window.audioContexts)).toBe(0);
  await winTestLevel(page);
  expect(await page.evaluate(() => window.audioContexts)).toBe(1);
  expect(await page.evaluate(() => window.soundsStarted)).toBeGreaterThan(0);
});

test('mute silences the game and is remembered', async ({ page }) => {
  await countSounds(page);
  await page.goto('/?level=test');
  await page.keyboard.press('m');
  await expect(page.locator('#sound')).toHaveText('off');
  await page.reload();
  await expect(page.locator('#sound')).toHaveText('off');
  await winTestLevel(page);
  expect(await page.evaluate(() => window.soundsStarted)).toBe(0);
  await page.keyboard.press('m');
  await expect(page.locator('#sound')).toHaveText('on');
});

test('every sound can be heard and is not distorted', async ({ page }) => {
  await page.goto('/');
  const peaks = await page.evaluate(async () => {
    const path = '/src/view/sound.ts';
    const { playSound } = await import(path);
    const result: Record<string, number> = {};
    for (const event of ['dig', 'collect', 'push', 'land', 'explode', 'exitOpen', 'won', 'lost']) {
      const audio = new OfflineAudioContext(1, 44100, 44100);
      playSound(audio, event);
      const samples = (await audio.startRendering()).getChannelData(0);
      result[event] = samples.reduce((peak, sample) => Math.max(peak, Math.abs(sample)), 0);
    }
    return result;
  });
  for (const [event, peak] of Object.entries(peaks)) {
    expect(peak, event).toBeGreaterThan(0.02);
    expect(peak, event).toBeLessThan(1);
  }
});
