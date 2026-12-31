import { expect, test } from 'vitest';
import { Camera } from '../../../../src/view/drawing/camera';

const screen = { width: 1000, height: 500 };
const cave = { width: 3000, height: 2000 };
const middle = { x: 1500, y: 1000 };
const LONG = 100;

const cameraAt = (player = middle) => new Camera(player, screen, cave, 0);

test('starts with the player in the middle', () => {
  expect(cameraAt().follow(middle, 0)).toEqual({ x: 1000, y: 750 });
});

test('stays still while the player moves around the middle', () => {
  const camera = cameraAt();
  expect(camera.follow({ x: 1690, y: 1090 }, LONG)).toEqual({ x: 1000, y: 750 });
  expect(camera.follow({ x: 1310, y: 910 }, 2 * LONG)).toEqual({ x: 1000, y: 750 });
});

test.each([
  ['right', { x: 1800, y: 1000 }, { x: 1100, y: 750 }],
  ['left', { x: 1200, y: 1000 }, { x: 900, y: 750 }],
  ['down', { x: 1500, y: 1200 }, { x: 1000, y: 850 }],
  ['up', { x: 1500, y: 800 }, { x: 1000, y: 650 }],
])('scrolls %s only as far as needed', (_, player, offset) => {
  const { x, y } = cameraAt().follow(player, LONG);
  expect(x).toBeCloseTo(offset.x);
  expect(y).toBeCloseTo(offset.y);
});

test('starts scrolling gently and does not move without time', () => {
  const camera = cameraAt();
  const player = { x: 1800, y: 1000 };
  expect(camera.follow(player, 0).x).toBe(1000);
  const first = camera.follow(player, 0.1).x;
  expect(first).toBeGreaterThan(1000);
  expect(first).toBeLessThan(1020);
});

test('a running player stays well inside the screen', () => {
  const camera = cameraAt();
  const cellsPerTick = 50;
  for (let time = 0; time < 20; time += 0.1) {
    const player = { x: middle.x + time * cellsPerTick, y: middle.y };
    const onScreen = player.x - camera.follow(player, time).x;
    expect(onScreen).toBeLessThan(screen.width * 0.8);
  }
});

test('stops at the edges of the cave', () => {
  expect(cameraAt({ x: 50, y: 50 }).follow({ x: 50, y: 50 }, 0)).toEqual({ x: 0, y: 0 });
  expect(cameraAt({ x: 2950, y: 1950 }).follow({ x: 2950, y: 1950 }, 0)).toEqual({ x: 2000, y: 1500 });
});

test('centres a cave that fits on the screen', () => {
  const camera = new Camera({ x: 50, y: 50 }, screen, { width: 400, height: 300 }, 0);
  expect(camera.follow({ x: 350, y: 250 }, LONG)).toEqual({ x: -300, y: -100 });
});
