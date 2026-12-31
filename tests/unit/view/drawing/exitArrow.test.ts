import { expect, test } from 'vitest';
import { arrowTo } from '../../../../src/view/drawing/exitArrow';

const screen = { width: 400, height: 300 };

test('no arrow while the exit is on screen', () => {
  expect(arrowTo({ x: 200, y: 150 }, screen)).toBeUndefined();
});

test.each([
  ['right', { x: 900, y: 150 }, 0],
  ['down', { x: 200, y: 900 }, Math.PI / 2],
  ['left', { x: -500, y: 150 }, Math.PI],
  ['up', { x: 200, y: -500 }, -Math.PI / 2],
])('points %s from the edge of the screen', (_, target, angle) => {
  const arrow = arrowTo(target, screen)!;
  expect(arrow.angle).toBeCloseTo(angle);
  expect(arrow.x).toBeGreaterThan(0);
  expect(arrow.x).toBeLessThan(screen.width);
  expect(arrow.y).toBeGreaterThan(0);
  expect(arrow.y).toBeLessThan(screen.height);
});
