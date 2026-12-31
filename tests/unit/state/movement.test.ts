import { describe, expect, test } from 'vitest';
import { game, play, rows } from './helpers';

describe('movement', () => {
  const directions = [
    ['up', 1, 0],
    ['down', 1, 2],
    ['left', 0, 1],
    ['right', 2, 1],
  ] as const;

  const around = (char: string) => [` ${char} `, `${char}1${char}`, ` ${char} `];

  test.each(directions)('moves %s into empty cells and dirt', (command, x, y) => {
    for (const char of [' ', '.']) {
      const g = play(game(around(char)), command);
      expect(g.players[0]).toMatchObject({ x, y });
      expect(g.cellAt(x, y).kind).toBe('player');
      expect(g.cellAt(1, 1).kind).toBe('empty');
    }
  });

  test.each(directions)('walls block moving %s', (command) => {
    for (const char of ['#', '%']) {
      expect(rows(play(game(around(char)), command))).toEqual(around(char));
    }
  });

  test('the cave edge blocks the player', () => {
    expect(rows(play(game(['1']), 'left', 'up', 'right', 'down'))).toEqual(['1']);
  });

  test('when two players move into the same cell, player 1 gets it', () => {
    const g = game(['1 2']);
    g.tick(['right', 'left']);
    expect(rows(g)).toEqual([' 12']);
  });

  test('the same commands always give the same result', () => {
    const run = () => rows(play(game(['1.o.*', '..  .', '.o...']), 'right', 'down', 'right', 'right', 'up'));
    expect(run()).toEqual(run());
  });
});
