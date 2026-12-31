import { expect, test } from 'vitest';
import { game, rows } from './helpers';

test('parsing then printing gives the same map', () => {
  const map = ['%%%%%%', '%1.#o%', '%2 *E%', '%%%%%%'];
  expect(rows(game(map))).toEqual(map);
});

test('finds player start positions', () => {
  expect(game([' 2', '1 ']).players).toMatchObject([{ x: 0, y: 1 }, { x: 1, y: 0 }]);
});

test('everything outside the cave is steel', () => {
  const g = game(['1']);
  for (const [x, y] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) {
    expect(g.cellAt(x, y).kind).toBe('steel');
  }
});

test.each([
  ['unknown character', ['1?'], 'Unknown character "?" at row 1, column 2'],
  ['uneven rows', ['1..', '..'], 'Row 2 has 2 cells, expected 3'],
  ['no player', ['...'], 'no player 1'],
  ['only player 2', ['2..'], 'no player 1'],
  ['repeated player', ['1.1'], 'Player 1 appears more than once'],
])('rejects a map with %s', (_, map, message) => {
  expect(() => game(map)).toThrow(message);
});
