import { expect, test } from 'vitest';
import { AMOEBA_MAX_CELLS } from '../../../src/state/constants';
import { Game } from '../../../src/state/game';
import { find, game, play, repeat, rows } from './helpers';

const room = ['1%%%%%%', '%     %', '%..a..%', '%  #  %', '%%%%%%%'];

const grow = (seed: number, ticks: number): string[] => {
  const level = { map: room.join('\n'), timeLimitTicks: 10_000, diamondsNeeded: 1, pointsPerDiamond: 10 };
  return rows(play(new Game(level, seed), ...repeat('none', ticks)));
};

test('grows into empty cells and dirt, but not walls', () => {
  const g = play(game(room), ...repeat('none', 100));
  expect(find(g, 'amoeba').length).toBeGreaterThan(1);
  expect(find(g, 'wall')).toEqual([{ x: 3, y: 3 }]);
});

test('the same seed gives the same growth, another seed does not', () => {
  expect(grow(5, 60)).toEqual(grow(5, 60));
  expect(grow(5, 60)).not.toEqual(grow(6, 60));
});

test('turns into diamonds when enclosed', () => {
  expect(rows(play(game(['1%%%%', '%aaa%', '%%%%%']), 'none'))).toEqual(['1%%%%', '%***%', '%%%%%']);
});

test('fills a closed room, then turns into diamonds', () => {
  const g = play(game(room, { timeLimitTicks: 10_000 }), ...repeat('none', 2000));
  expect(find(g, 'amoeba')).toEqual([]);
  expect(find(g, 'diamond')).toHaveLength(14);
});

test('turns into boulders when too large', () => {
  const g = game(['1%%', ...Array<string>(AMOEBA_MAX_CELLS).fill('%a%'), '% %']);
  play(g, 'none');
  expect(find(g, 'boulder')).toHaveLength(AMOEBA_MAX_CELLS);
});

test.each(['f', 'b'])('enemy %s explodes on contact', (enemy) => {
  expect(play(game(['%%%%%1', `%${enemy}a %%`, '%%%%%%']), 'none').events).toEqual(['explode']);
});

test('a cave can have its own size limit and growth', () => {
  const small = game(['1%%', '%a%', '%a%', '% %'], { settings: { amoebaMaxCells: 2 } });
  expect(find(play(small, 'none'), 'boulder')).toHaveLength(2);

  const still = game(room, { settings: { amoebaGrowthChance: 0 } });
  expect(find(play(still, ...repeat('none', 100)), 'amoeba')).toHaveLength(1);
});
