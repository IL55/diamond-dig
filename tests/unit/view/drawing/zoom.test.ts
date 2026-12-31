import { expect, test } from 'vitest';
import { TILE } from '../../../../src/view/drawing/tile';
import { zoomFor } from '../../../../src/view/drawing/zoom';

test.each([
  [1280, 720],
  [1920, 1000],
  [2560, 1300],
  [1000, 1400],
])('a %i by %i screen shows about 20 by 12 cells', (width, height) => {
  const tile = TILE * zoomFor({ width, height });
  expect(Number.isInteger(tile)).toBe(true);
  expect(width / tile).toBeGreaterThanOrEqual(20);
  expect(height / tile).toBeGreaterThanOrEqual(12);
  expect(Math.min(width / tile / 20, height / tile / 12)).toBeLessThan(1.05);
});

test('small screens show fewer cells instead of smaller ones', () => {
  expect(zoomFor({ width: 300, height: 200 })).toBe(1);
});
