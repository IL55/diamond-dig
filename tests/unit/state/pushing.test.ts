import { describe, expect, test } from 'vitest';
import { PUSH_TICKS } from '../../../src/state/constants';
import { game, play, repeat, rows, untilLooseObjectsMove } from './helpers';

describe('pushing', () => {
  test('a boulder moves after enough ticks of pushing', () => {
    const g = play(game(['1o ', '%%%']), ...repeat('right', PUSH_TICKS - 1));
    expect(rows(g)).toEqual(['1o ', '%%%']);
    expect(rows(play(g, 'right'))).toEqual([' 1o', '%%%']);
  });

  test('pushes left too', () => {
    expect(rows(play(game([' o1', '%%%']), ...repeat('left', PUSH_TICKS)))).toEqual(['o1 ', '%%%']);
  });

  test('stopping resets the push', () => {
    const g = play(game(['1o ', '%%%']), ...repeat('right', PUSH_TICKS - 1), 'none', 'right');
    expect(rows(g)).toEqual(['1o ', '%%%']);
  });

  test.each([
    ['into an occupied cell', ['1o.', '%%%'], 'right'],
    ['up', [' ', 'o', '1'], 'up'],
    ['down', ['1', 'o', '.'], 'down'],
  ] as const)('cannot push %s', (_, map, command) => {
    // The "up" map has a free cell above the boulder, the "down" map has dirt that holds it.
    expect(rows(play(game([...map]), ...repeat(command, PUSH_TICKS + 1)))).toEqual(map);
  });

  test('cannot push a falling boulder', () => {
    const g = game(['%o %', '1  %', '%  %', '%  %', '%  %']);
    play(g, ...untilLooseObjectsMove, 'none'); // The boulder is now beside the player and falling.
    expect(g.cellAt(1, 1)).toMatchObject({ kind: 'boulder', falling: true });
    play(g, 'right');
    expect(g.players[0]).toMatchObject({ x: 0, y: 1 });
    expect(g.cellAt(1, 2).kind).toBe('boulder');
  });
});
