import { expect, test } from 'vitest';
import { isMoving, motionAt } from '../../../../src/view/drawing/motion';

const moved = { movedFrom: () => ({ x: 2, y: 5 }) };
const still = { movedFrom: () => undefined };

test('slides from the old cell to the new one', () => {
  expect(motionAt(moved, 3, 5, 0)).toEqual({ x: 2, y: 5, dx: 1, dy: 0 });
  expect(motionAt(moved, 3, 5, 0.5)).toMatchObject({ x: 2.5, y: 5 });
  expect(motionAt(moved, 3, 5, 1)).toMatchObject({ x: 3, y: 5 });
});

test('things that did not move stay exactly in their cell', () => {
  const motion = motionAt(still, 3, 5, 0.5);
  expect(motion).toMatchObject({ x: 3, y: 5 });
  expect(isMoving(motion)).toBe(false);
});
