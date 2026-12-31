import { expect, test } from 'vitest';
import { Game } from '../../../src/state/game';
import { game, play, repeat, rows } from './helpers';

const always = { settings: { slimeChance: 1 } };

test.each(['o', '*'])('"%s" passes through into the empty cell below', (object) => {
  const g = play(game([`%${object}%`, '%s%', '% %', '% %', '%%1'], always), 'none');
  expect(rows(g)).toEqual(['% %', '%s%', `%${object}%`, '% %', '%%1']);
  expect(g.movedFrom(1, 2)).toEqual({ x: 1, y: 0 });
  expect(rows(play(g, 'none'))[3]).toBe(`%${object}%`);
});

test('nothing passes when the cell below is blocked', () => {
  const map = ['%o%', '%s%', '%.%', '%%1'];
  expect(rows(play(game(map, always), ...repeat('none', 20)))).toEqual(map);
});

test('a falling boulder lands on the slime first', () => {
  const g = game(['%o%', '% %', '%s%', '% %', '%%1'], always);
  while (!g.events.includes('land')) play(g, 'none');
  expect(rows(g)[1]).toBe('%o%');
  expect(rows(play(g, 'none'))[3]).toBe('%o%');
});

test('a boulder that comes through can kill the player', () => {
  const g = play(game(['%o%', '%s%', '% %', '%1%', '%%%'], always), 'none', 'none');
  expect(g.status).toBe('lost');
});

test('how long it takes depends on the seed', () => {
  const ticksUntilThrough = (seed: number) => {
    const map = '%o%\n%s%\n% %\n%%1';
    const g = new Game({ map, timeLimitTicks: 1000, diamondsNeeded: 1, pointsPerDiamond: 10 }, seed);
    while (g.cellAt(1, 0).kind === 'boulder' && g.status === 'playing') g.tick([]);
    expect(g.status).toBe('playing');
    return g.ticks;
  };
  const seeds = [1, 2, 3, 4, 5];
  expect(seeds.map(ticksUntilThrough)).toEqual(seeds.map(ticksUntilThrough));
  expect(new Set(seeds.map(ticksUntilThrough)).size).toBeGreaterThan(1);
});

test('the player cannot enter it', () => {
  expect(rows(play(game(['1s ']), 'right'))).toEqual(['1s ']);
});
