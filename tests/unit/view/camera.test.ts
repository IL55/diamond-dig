import { expect, test } from 'vitest';
import { cameraOffset } from '../../../src/view/drawing/camera';

test.each([
  ['centres the target', 500, 200, 1000, 400],
  ['stops at the start', 50, 200, 1000, 0],
  ['stops at the end', 990, 200, 1000, 800],
  ['centres a small cave', 50, 300, 100, -100],
])('camera %s', (_, target, screen, cave, offset) => {
  expect(cameraOffset(target, screen, cave)).toBe(offset);
});

test('stops at whole pixels of the zoomed picture', () => {
  expect(cameraOffset(500.3, 200, 1000, 1.25) * 1.25).toBeCloseTo(500);
});
