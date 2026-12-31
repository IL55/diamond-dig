import { expect, test } from 'vitest';
import { viewportsFor } from '../../../../src/view/drawing/viewports';

const player = { x: 0, y: 0, status: 'playing' } as const;
const bigCave = { width: 100, height: 100 };

test('one player sees the whole screen', () => {
  expect(viewportsFor({ width: 800, height: 600 }, { ...bigCave, players: [player] })).toEqual([
    { x: 0, y: 0, width: 800, height: 600, player: 0, zoom: 1.25 },
  ]);
});

test('two players share the screen when the cave fits', () => {
  expect(viewportsFor({ width: 800, height: 600 }, { width: 10, height: 10, players: [player, player] })).toHaveLength(1);
});

test('zooms in only as far as both players stay in view', () => {
  const [shared] = viewportsFor({ width: 2000, height: 1200 }, { width: 40, height: 22, players: [player, player] });
  expect(shared!.zoom).toBe(50 / 32);
});

test('a wide screen is split side by side, a tall one from top to bottom', () => {
  const game = { ...bigCave, players: [player, player] };
  const [left, right] = viewportsFor({ width: 806, height: 600 }, game);
  expect(left).toEqual({ x: 0, y: 0, width: 400, height: 600, player: 0, zoom: 1 });
  expect(right).toEqual({ x: 406, y: 0, width: 400, height: 600, player: 1, zoom: 1 });
  const [top, bottom] = viewportsFor({ width: 600, height: 806 }, game);
  expect(top).toMatchObject({ y: 0, height: 400, player: 0 });
  expect(bottom).toMatchObject({ y: 406, height: 400, player: 1 });
});

test.each([1, 2])('the whole cave fits in one picture for %i players, even on a small screen', (count) => {
  const screen = { width: 640, height: 400 };
  const cave = { width: 40, height: 22, players: Array(count).fill(player) };
  const [view, ...others] = viewportsFor(screen, cave, { wholeCave: true });
  expect(others).toEqual([]);
  const tile = view!.zoom * 32;
  expect(Number.isInteger(tile)).toBe(true);
  expect(tile * cave.width).toBeLessThanOrEqual(screen.width);
  expect(tile * cave.height).toBeLessThanOrEqual(screen.height);
});

test('showing the whole of a small cave does not enlarge it further', () => {
  const screen = { width: 1300, height: 720 };
  const smallCave = { width: 8, height: 5, players: [player] };
  expect(viewportsFor(screen, smallCave, { wholeCave: true })).toEqual(viewportsFor(screen, smallCave));
});

test('online, each player sees only their own part of the cave', () => {
  const views = viewportsFor({ width: 800, height: 600 }, { ...bigCave, players: [player, player] }, { onlyPlayer: 1 });
  expect(views).toEqual([{ x: 0, y: 0, width: 800, height: 600, player: 1, zoom: 1.25 }]);
});
