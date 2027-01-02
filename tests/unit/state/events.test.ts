import { describe, expect, test } from 'vitest';
import { PUSH_TICKS, TICKS_PER_SECOND } from '../../../src/state/constants';
import type { Command } from '../../../src/state/types';
import { game, play, repeat, untilLooseObjectsMove } from './helpers';

describe('events', () => {
  test.each([
    ['digging', ['1.'], ['right'], ['dig']],
    ['moving into an empty cell', ['1 '], ['right'], []],
    ['collecting the last diamond needed', ['1*'], ['right'], ['collect', 'exitOpen']],
    ['pushing a boulder', ['1o ', '%%%'], repeat('right', PUSH_TICKS), ['push']],
    ['a boulder landing', ['o1', ' %'], [...untilLooseObjectsMove, 'none', 'none'], ['land']],
    ['a boulder killing the player', ['o', ' ', '1'], [...untilLooseObjectsMove, 'none', 'none'], ['explode', 'lost']],
    ['winning', ['1*E'], ['right', 'right'], ['won']],
  ] as [string, string[], Command[], string[]][])('%s is reported', (_, map, commands, events) => {
    expect(play(game(map), ...commands).events).toEqual(events);
  });

  test('running out of time is reported once', () => {
    const g = play(game(['1'], { timeLimitTicks: 1 }), 'none');
    expect(g.events).toEqual(['lost']);
    expect(play(g, 'none').events).toEqual([]);
  });

  test('the last 20 seconds are announced every 2 seconds', () => {
    const g = game(['1'], { timeLimitTicks: 25 * TICKS_PER_SECOND });
    const announced: number[] = [];
    while (g.status === 'playing') {
      play(g, 'none');
      if (g.events.includes('lowTime')) announced.push(g.timeLeft / TICKS_PER_SECOND);
    }
    expect(announced).toEqual([20, 18, 16, 14, 12, 10, 8, 6, 4, 2]);
  });

  test('events are cleared after a win', () => {
    expect(play(game(['1*E']), 'right', 'right', 'none').events).toEqual([]);
  });
});
