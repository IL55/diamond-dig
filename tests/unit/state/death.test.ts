import { describe, expect, test } from 'vitest';
import { EXPLOSION_TICKS } from '../../../src/state/constants';
import { game, play, repeat, rows, untilLooseObjectsMove } from './helpers';

describe('death', () => {
  test.each(['o', '*'])('a falling %s kills the player and leaves steel and the exit', (char) => {
    const g = play(game([`..${char}..`, '.. ..', '.%1E.', '.....']), ...untilLooseObjectsMove, 'none', 'none');
    expect(g.status).toBe('lost');
    expect(g.players[0]?.status).toBe('dead');
    expect(rows(g)).toEqual(['.. ..', '.xxx.', '.%xE.', '.xxx.']);
  });

  test('the explosion clears after a few ticks', () => {
    const g = play(game(['%o%', '% %', '%1%', '%%%']), ...untilLooseObjectsMove, 'none', 'none');
    play(g, ...repeat('none', EXPLOSION_TICKS - 1));
    expect(rows(g)).toEqual(['% %', '%x%', '%x%', '%%%']);
    expect(rows(play(g, 'none'))).toEqual(['% %', '% %', '% %', '%%%']);
  });

  test('the player can outrun a boulder falling behind them', () => {
    const g = game(['o', '1', ...Array<string>(10).fill(' '), '%']);
    expect(play(g, ...repeat('down', 10)).status).toBe('playing');
  });

  test('a player who stops below a loosened boulder has time to react', () => {
    const g = play(game(['o', '1', ' ', '%']), 'down', ...untilLooseObjectsMove);
    expect(g.status).toBe('playing');
    expect(play(g, 'none').status).toBe('lost');
  });

  test('the death of either player loses the level', () => {
    const g = play(game(['1.o', '.. ', '..2']), ...untilLooseObjectsMove, 'none', 'none');
    expect(g.status).toBe('lost');
    expect(g.players.map((p) => p.status)).toEqual(['playing', 'dead']);
  });
});
