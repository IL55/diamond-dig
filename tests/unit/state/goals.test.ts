import { describe, expect, test } from 'vitest';
import { game, play, rows } from './helpers';

describe('diamonds, exit and time', () => {
  test('both players share diamonds and score', () => {
    const g = game(['1**2'], { diamondsNeeded: 2 });
    g.tick(['right', 'left']);
    expect(g).toMatchObject({ diamondsCollected: 2, score: 20, exitOpen: true });
  });

  test('a closed exit blocks the player', () => {
    const g = play(game(['1E']), 'right');
    expect(rows(g)).toEqual(['1E']);
    expect(g.status).toBe('playing');
  });

  test('a single player wins by entering the open exit', () => {
    const g = play(game(['1*E']), 'right', 'right');
    expect(g.status).toBe('won');
    expect(rows(g)).toEqual(['  E']);
  });

  test('two players win only when both have entered the exit', () => {
    const g = game(['1E 2'], { diamondsNeeded: 0 });
    g.tick(['right', 'none']);
    expect(g.status).toBe('playing');
    g.tick(['none', 'left']);
    g.tick(['none', 'left']);
    expect(g.status).toBe('won');
  });

  test('running out of time loses the level', () => {
    const g = play(game(['1 '], { timeLimitTicks: 2 }), 'none');
    expect(g).toMatchObject({ status: 'playing', timeLeft: 1 });
    play(g, 'none');
    expect(g).toMatchObject({ status: 'lost', timeLeft: 0 });
    expect(rows(play(g, 'right'))).toEqual(['1 ']);
  });
});
