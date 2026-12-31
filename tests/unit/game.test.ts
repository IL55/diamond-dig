import { describe, expect, test } from 'vitest';
import { type Command, EXPLOSION_TICKS, PUSH_TICKS } from '../../src/state/game';
import { game, play, rows } from './helpers';

const repeat = (command: Command, times: number): Command[] => Array(times).fill(command);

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

describe('gravity', () => {
  test.each(['o', '*'])('%s falls one cell per tick, then rests', (char) => {
    const g = game([`${char}1`, ' %', ' %']);
    play(g, 'none');
    expect(rows(g)).toEqual([' 1', `${char}%`, ' %']);
    play(g, 'none');
    expect(rows(g)).toEqual([' 1', ' %', `${char}%`]);
    expect(g.cellAt(0, 2)).toMatchObject({ falling: true });
    play(g, 'none');
    expect(g.cellAt(0, 2)).toMatchObject({ falling: false });
  });

  test.each(['o', '*', '#'])('rolls left off %s when both sides are free', (base) => {
    expect(rows(play(game([' o 1', ` ${base} %`]), 'none'))).toEqual(['o  1', ` ${base} %`]);
  });

  test('rolls right when the left is blocked', () => {
    expect(rows(play(game(['%o 1', '%# %']), 'none'))).toEqual(['% o1', '%# %']);
  });

  test.each([
    ['dirt', [' o 1', ' . %']],
    ['steel', [' o 1', ' % %']],
    ['a wall with the lower cells blocked', [' o 1', '.#.%']],
    ['a wall with the sides blocked', ['.o.1', ' # %']],
  ])('stays put on %s', (_, map) => {
    expect(rows(play(game(map), 'none', 'none'))).toEqual(map);
  });

  test('a resting boulder above the player does not fall or kill', () => {
    const g = play(game(['o', '1', '%']), 'none', 'none');
    expect(rows(g)).toEqual(['o', '1', '%']);
    expect(g.status).toBe('playing');
  });
});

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
    play(g, 'none'); // The boulder is now beside the player and falling.
    expect(g.cellAt(1, 1)).toMatchObject({ kind: 'boulder', falling: true });
    play(g, 'right');
    expect(g.players[0]).toMatchObject({ x: 0, y: 1 });
    expect(g.cellAt(1, 2).kind).toBe('boulder');
  });
});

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
    const g = play(game(['1 '], { timeLimit: 2 }), 'none');
    expect(g).toMatchObject({ status: 'playing', timeLeft: 1 });
    play(g, 'none');
    expect(g).toMatchObject({ status: 'lost', timeLeft: 0 });
    expect(rows(play(g, 'right'))).toEqual(['1 ']);
  });
});

describe('death', () => {
  test.each(['o', '*'])('a falling %s kills the player and leaves steel and the exit', (char) => {
    const g = play(game([`..${char}..`, '.. ..', '.%1E.', '.....']), 'none', 'none');
    expect(g.status).toBe('lost');
    expect(g.players[0]?.status).toBe('dead');
    expect(rows(g)).toEqual(['.. ..', '.xxx.', '.%xE.', '.xxx.']);
  });

  test('the explosion clears after a few ticks', () => {
    const g = play(game(['%o%', '% %', '%1%', '%%%']), 'none', 'none');
    play(g, ...repeat('none', EXPLOSION_TICKS - 1));
    expect(rows(g)).toEqual(['% %', '%x%', '%x%', '%%%']);
    expect(rows(play(g, 'none'))).toEqual(['% %', '% %', '% %', '%%%']);
  });

  test('the player can outrun a boulder falling behind them', () => {
    const g = play(game(['o', '1', ' ', ' ', '%']), 'down', 'down');
    expect(g.status).toBe('playing');
    expect(play(g, 'none').status).toBe('lost');
  });

  test('the death of either player loses the level', () => {
    const g = play(game(['1.o', '.. ', '..2']), 'none', 'none');
    expect(g.status).toBe('lost');
    expect(g.players.map((p) => p.status)).toEqual(['playing', 'dead']);
  });
});

describe('events', () => {
  test.each([
    ['digging', ['1.'], ['right'], ['dig']],
    ['moving into an empty cell', ['1 '], ['right'], []],
    ['collecting the last diamond needed', ['1*'], ['right'], ['collect', 'exitOpen']],
    ['pushing a boulder', ['1o ', '%%%'], repeat('right', PUSH_TICKS), ['push']],
    ['a boulder landing', ['o1', ' %'], ['none', 'none'], ['land']],
    ['a boulder killing the player', ['o', ' ', '1'], ['none', 'none'], ['explode', 'lost']],
    ['winning', ['1*E'], ['right', 'right'], ['won']],
  ] as [string, string[], Command[], string[]][])('%s is reported', (_, map, commands, events) => {
    expect(play(game(map), ...commands).events).toEqual(events);
  });

  test('running out of time is reported once', () => {
    const g = play(game(['1'], { timeLimit: 1 }), 'none');
    expect(g.events).toEqual(['lost']);
    expect(play(g, 'none').events).toEqual([]);
  });

  test('events are cleared after a win', () => {
    expect(play(game(['1*E']), 'right', 'right', 'none').events).toEqual([]);
  });
});

test('a small level can be played from start to exit', () => {
  const g = game(['%%%%%%%', '%1o .*%', '%....E%', '%%%%%%%']);
  // Push the boulder, dig under it, and find the exit still closed.
  play(g, ...repeat('right', PUSH_TICKS), 'down', 'right', 'right', 'right');
  expect(g.players[0]).toMatchObject({ x: 4, y: 2 });
  // Collect the diamond, then leave.
  play(g, 'up', 'right', 'down');
  expect(g.diamondsCollected).toBe(1);
  expect(g.status).toBe('won');
});
