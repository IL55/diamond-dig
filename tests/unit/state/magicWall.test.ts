import { expect, test } from 'vitest';
import { MAGIC_WALL_TICKS } from '../../../src/state/constants';
import { game, play, repeat, rows, untilLooseObjectsMove } from './helpers';

const cave = (object: string, below = ' ') => [`%${object}%%`, '% %%', '%m%%', `%${below}%%`, '%%%1'];

test.each([
  ['a boulder', 'o', '*'],
  ['a diamond', '*', 'o'],
])('%s is swapped', (_, object, result) => {
  const g = game(cave(object));
  expect(g.magicWallActive).toBe(false);
  play(g, ...untilLooseObjectsMove, 'none', 'none');
  expect(g).toMatchObject({ magicWallActive: true, events: ['magic'] });
  expect(rows(g)).toEqual(['% %%', '% %%', '%m%%', `%${result}%%`, '%%%1']);
});

test('an object at rest on the wall does not start it', () => {
  const g = play(game(['%o%', '%m%', '% %', '%%1']), ...untilLooseObjectsMove, 'none', 'none');
  expect(g.magicWallActive).toBe(false);
  expect(rows(g)).toEqual(['%o%', '%m%', '% %', '%%1']);
});

test('an object is lost when the cell below the wall is blocked', () => {
  expect(rows(play(game(cave('o', '.')), ...untilLooseObjectsMove, 'none', 'none'))).toEqual(['% %%', '% %%', '%m%%', '%.%%', '%%%1']);
});

test('nothing comes out after the time has run out', () => {
  // The first boulder starts the wall. The second is held up by dirt until the player digs it away.
  const g = game(['%o%o%%', '% %.1%', '%m% %%', '% %m%%', '%%% %%', '%%%%%%']);
  play(g, ...repeat('none', MAGIC_WALL_TICKS + 2), ...untilLooseObjectsMove);
  expect(g.magicWallActive).toBe(false);
  play(g, 'left', 'right', ...untilLooseObjectsMove, 'none', 'none');
  expect(rows(g)).toEqual(['% % %%', '% % 1%', '%m% %%', '%*%m%%', '%%% %%', '%%%%%%']);
});

test('a cave can set how long the wall works', () => {
  const g = game(cave('o'), { settings: { magicWallTicks: 2 } });
  play(g, ...untilLooseObjectsMove, 'none', 'none');
  expect(g.magicWallActive).toBe(true);
  expect(play(g, 'none').magicWallActive).toBe(false);
});
