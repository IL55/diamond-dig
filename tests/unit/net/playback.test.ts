import { expect, test } from 'vitest';
import { Playback } from '../../../src/net/playback';
import { takeSnapshot } from '../../../src/net/snapshot';
import { Campaign } from '../../../src/state/campaign';
import { LEVELS } from '../../../src/state/levels';

const TICK = 100;
const campaign = new Campaign([LEVELS.test]);
const base = takeSnapshot(campaign, 'playing', 1);
const at = (ticks: number, gameNumber = 1) => ({ ...base, gameNumber, game: { ...base.game, ticks } });

function setup() {
  const playback = new Playback(TICK);
  const shown = (now: number) => playback.advance(now).map(({ game }) => game.ticks);
  return { playback, shown };
}

test('snapshots that arrive together are shown one tick apart', () => {
  const { playback, shown } = setup();
  for (const tick of [1, 2, 3]) playback.add(at(tick));
  expect([1000, 1050, 1100, 1150, 1200].map(shown)).toEqual([[1], [], [2], [], [3]]);
});

test('catches up when too many are waiting', () => {
  const { playback, shown } = setup();
  for (let tick = 1; tick <= 10; tick++) playback.add(at(tick));
  expect(shown(1000)).toEqual([1, 2, 3, 4, 5, 6, 7]);
});

test('progress runs from 0 to 1 and waits there for a late snapshot', () => {
  const { playback, shown } = setup();
  playback.add(at(1));
  shown(1000);
  expect([1000, 1050, 1100, 1500].map((now) => playback.progress(now))).toEqual([0, 0.5, 1, 1]);
  playback.add(at(2));
  shown(1500);
  expect(playback.progress(1500)).toBe(0);
});

test('pausing is shown at once and does not repeat the last movement', () => {
  const { playback, shown } = setup();
  playback.add(at(1));
  shown(1000);
  playback.add({ ...at(1), mode: 'paused' });
  expect(shown(1030)).toEqual([1]);
  expect(playback.progress(1050)).toBe(0.5);
});
