import { expect, test } from 'vitest';
import { poseFor } from '../../../../src/view/drawing/cells/player/pose';
import { SPRITES } from '../../../../src/view/drawing/cells/player/sprites';

const still = { dx: 0, dy: 0 };

test.each(Object.entries(SPRITES))('sprite %s is 16 by 16 and uses known characters', (_, sprite) => {
  const rows = sprite.trim().split('\n');
  expect(rows).toHaveLength(16);
  for (const row of rows) expect(row).toMatch(/^[.hdyfwksb]{16}$/);
});

test.each([
  [{ dx: 1, dy: 0 }, 'right'],
  [{ dx: -1, dy: 0 }, 'left'],
  [{ dx: 0, dy: 1 }, 'down'],
  [{ dx: 0, dy: -1 }, 'up'],
])('faces the way it moves, with one step per cell: %o', (motion, direction) => {
  const poses = [4, 4.9, 5, 5.9, 6].map((time) => poseFor(motion, time));
  expect(poses).toEqual([1, 1, 2, 2, 1].map((step) => `${direction}${step}`));
});

test('blinks and taps a foot while waiting', () => {
  const poses = Array.from({ length: 48 }, (_, tick) => poseFor(still, tick));
  expect(poses.filter((pose) => pose === 'blink')).toHaveLength(2);
  expect(poses.filter((pose) => pose === 'tap')).toHaveLength(8);
  expect(poses.filter((pose) => pose === 'stand')).toHaveLength(38);
});
