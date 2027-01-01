import { describe, expect, test } from 'vitest';
import { EXPLOSION_TICKS } from '../../../src/state/constants';
import { find, game, play, repeat, rows } from './helpers';

const FALLING_BOULDER = { kind: 'boulder', falling: true, looseTicks: 0 } as const;

describe.each([
  ['firefly', 'f'],
  ['butterfly', 'b'],
] as const)('%s', (kind, char) => {
  const path = (map: string[], ticks: number) => {
    const g = game(map);
    return repeat('none', ticks).map((command) => find(play(g, command), kind)[0]!);
  };

  test('goes round a room along the walls, clockwise for a firefly', () => {
    const cells = path(['%%%%%', '%   %', '%   %', `%${char}  %`, '%%%%%', '1%%%%'], 12);
    const corners = cells.filter((p) => p.x !== 2 && p.y !== 2).map((p) => `${p.x},${p.y}`);
    const order = [...new Set(corners)];
    expect(order).toEqual(
      kind === 'firefly' ? ['1,1', '3,1', '3,3', '1,3'] : ['3,3', '3,1', '1,1', '1,3'],
    );
    expect(cells.some((p) => p.x === 2 && p.y === 2)).toBe(false);
  });

  test.each([
    ['top left', 1, 1],
    ['top right', 4, 1],
    ['bottom left', 1, 4],
    ['bottom right', 4, 4],
    ['top side', 2, 1],
    ['right side', 4, 2],
    ['bottom side', 3, 4],
    ['left side', 1, 3],
  ])('goes round the whole room when it starts at the %s', (_, x, y) => {
    const map = ['%%%%%%', '%    %', '%    %', '%    %', '%    %', '%%%%%%', '1%%%%%'];
    map[y] = map[y]!.slice(0, x) + char + map[y]!.slice(x + 1);
    expect(new Set(path(map, 16).map((p) => `${p.x},${p.y}`)).size).toBe(12);
  });

  test('goes round an obstacle', () => {
    const map =
      kind === 'firefly'
        ? ['     ', '  f  ', '  %  ', '     ', '     ', '%%%%%', '1%%%%']
        : ['     ', '     ', '  %b ', '     ', '     ', '%%%%%', '1%%%%'];
    const visited = new Set(path(map, 16).map((p) => `${p.x},${p.y}`));
    expect([...visited].sort()).toEqual(['1,1', '1,2', '1,3', '2,1', '2,3', '3,1', '3,2', '3,3']);
  });

  test('explodes next to the player and kills them', () => {
    const g = play(game(['%%%%', `%1${char}%`, '%%%%']), 'none');
    expect(g).toMatchObject({ status: 'lost', events: ['explode', 'lost'] });
  });

  test('does not touch the player diagonally', () => {
    expect(play(game(['1%%', `%${char}%`, '%%%']), 'none', 'none').status).toBe('playing');
  });

  test('explodes when an object falls on it', () => {
    const g = game(['%%%%%%', '%% %%%', `%%${char}%%%`, '%...%%', '%%%%%1']);
    g.set(2, 1, FALLING_BOULDER);
    play(g, 'none');
    expect(g.events).toContain('explode');
    expect(find(g, kind)).toEqual([]);
    expect(g.status).toBe('playing');
  });
});

test('a firefly explosion leaves nothing', () => {
  const g = game(['%%%%%%', '%% %%%', '%%f%%%', '%...%%', '%%%%%1']);
  g.set(2, 1, FALLING_BOULDER);
  play(g, 'none', ...repeat('none', EXPLOSION_TICKS));
  expect(rows(g)).toEqual(['%%%%%%', '%% %%%', '%% %%%', '%   %%', '%%%%%1']);
});

test('a butterfly explosion leaves diamonds that can be collected', () => {
  const g = game(['%%%%%%', '%% %%%', '%%b%%%', '%...1%', '%%%%%%']);
  g.set(2, 1, FALLING_BOULDER);
  play(g, 'none', ...repeat('none', EXPLOSION_TICKS));
  expect(rows(g).slice(2)).toEqual(['%%*%%%', '%***1%', '%%%%%%']);
  expect(play(g, 'left').diamondsCollected).toBe(1);
});
