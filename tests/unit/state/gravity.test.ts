import { describe, expect, test } from 'vitest';
import { game, play, rows, untilLooseObjectsMove } from './helpers';

describe('gravity', () => {
  test.each(['o', '*'])('%s falls one cell per tick, then rests', (char) => {
    const g = game([`${char}1`, ' %', ' %']);
    play(g, ...untilLooseObjectsMove);
    expect(rows(g)).toEqual([`${char}1`, ' %', ' %']);
    play(g, 'none');
    expect(rows(g)).toEqual([' 1', `${char}%`, ' %']);
    play(g, 'none');
    expect(rows(g)).toEqual([' 1', ' %', `${char}%`]);
    expect(g.cellAt(0, 2)).toMatchObject({ falling: true });
    play(g, 'none');
    expect(g.cellAt(0, 2)).toMatchObject({ falling: false });
  });

  test.each(['o', '*', '#'])('rolls left off %s when both sides are free', (base) => {
    expect(rows(play(game([' o 1', ` ${base} %`]), ...untilLooseObjectsMove, 'none'))).toEqual(['o  1', ` ${base} %`]);
  });

  test('rolls right when the left is blocked', () => {
    expect(rows(play(game(['%o 1', '%# %']), ...untilLooseObjectsMove, 'none'))).toEqual(['% o1', '%# %']);
  });

  test.each([
    ['dirt', [' o 1', ' . %']],
    ['steel', [' o 1', ' % %']],
    ['a wall with the lower cells blocked', [' o 1', '.#.%']],
    ['a wall with the sides blocked', ['.o.1', ' # %']],
  ])('stays put on %s', (_, map) => {
    expect(rows(play(game(map), ...untilLooseObjectsMove, 'none'))).toEqual(map);
  });

  test('the delay starts again when a loose object is supported in between', () => {
    const g = game(['%o%', '1 %', '%%%']);
    play(g, 'none', 'none', 'right', 'left');
    expect(g.cellAt(1, 0)).toMatchObject({ kind: 'boulder', looseTicks: 1 });
  });

  test('a resting boulder above the player does not fall or kill', () => {
    const g = play(game(['o', '1', '%']), ...untilLooseObjectsMove, 'none', 'none');
    expect(rows(g)).toEqual(['o', '1', '%']);
    expect(g.status).toBe('playing');
  });
});
