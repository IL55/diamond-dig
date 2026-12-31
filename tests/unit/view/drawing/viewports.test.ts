import { expect, test } from 'vitest';
import { viewportsFor } from '../../../../src/view/drawing/viewports';

const player = { x: 0, y: 0, status: 'playing' } as const;
const bigCave = { width: 100, height: 100 };

test('one player sees the whole screen', () => {
  expect(viewportsFor({ width: 800, height: 600 }, { ...bigCave, players: [player] })).toEqual([
    { x: 0, y: 0, width: 800, height: 600, player: 0 },
  ]);
});

test('two players share the screen when the cave fits', () => {
  expect(viewportsFor({ width: 800, height: 600 }, { width: 10, height: 10, players: [player, player] })).toHaveLength(1);
});

test('a wide screen is split side by side, a tall one from top to bottom', () => {
  const game = { ...bigCave, players: [player, player] };
  const [left, right] = viewportsFor({ width: 806, height: 600 }, game);
  expect(left).toEqual({ x: 0, y: 0, width: 400, height: 600, player: 0 });
  expect(right).toEqual({ x: 406, y: 0, width: 400, height: 600, player: 1 });
  const [top, bottom] = viewportsFor({ width: 600, height: 806 }, game);
  expect(top).toMatchObject({ y: 0, height: 400, player: 0 });
  expect(bottom).toMatchObject({ y: 406, height: 400, player: 1 });
});
