import { expect, test } from 'vitest';
import { FLOOD_TICKS, floodStrength } from '../../../../src/view/drawing/flood';

test('spreads outwards from the player', () => {
  expect(floodStrength(1, 2)).toBe(1);
  expect(floodStrength(1, 30)).toBe(0);
  expect(floodStrength(8, 30)).toBe(1);
});

test('reaches the far end of a large cave before it fades', () => {
  const reached = Array.from({ length: FLOOD_TICKS }, (_, tick) => floodStrength(tick, 60));
  expect(Math.max(...reached)).toBe(1);
});

test('fades away', () => {
  expect(floodStrength(FLOOD_TICKS - 2, 0)).toBeLessThan(1);
  expect(floodStrength(FLOOD_TICKS, 0)).toBe(0);
  expect(floodStrength(FLOOD_TICKS * 5, 0)).toBe(0);
});
