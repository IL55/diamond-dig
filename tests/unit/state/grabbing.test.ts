import { expect, test } from 'vitest';
import type { Command } from '../../../src/state/types';
import { game, play, repeat, rows, untilLooseObjectsMove } from './helpers';

test.each([
  ['grab-up', ['. .', '.1.', '...']],
  ['grab-down', ['...', '.1.', '. .']],
  ['grab-left', ['...', ' 1.', '...']],
  ['grab-right', ['...', '.1 ', '...']],
] as [Command, string[]][])('%s digs without moving', (command, expected) => {
  const g = play(game(['...', '.1.', '...']), command);
  expect(rows(g)).toEqual(expected);
  expect(g.players[0]).toMatchObject({ x: 1, y: 1 });
  expect(g.events).toEqual(['dig']);
});

test('grabbing a diamond collects it and can open the exit', () => {
  const g = play(game(['1*']), 'grab-right');
  expect(rows(g)).toEqual(['1 ']);
  expect(g).toMatchObject({ diamondsCollected: 1, score: 10, exitOpen: true, events: ['collect', 'exitOpen'] });
});

test.each([' ', '#', '%', 'o', 'E', '2'])('grabbing "%s" does nothing', (char) => {
  const map = [`1${char} `, '%%%'];
  const g = play(game(map, { diamondsNeeded: 0 }), ...repeat('grab-right', 5));
  expect(rows(g)).toEqual(map);
  expect(g.status).toBe('playing');
});

test('digging away the support from the side makes a boulder fall', () => {
  const g = play(game(['%o%', '1.%', '% %', '%%%']), 'grab-right', ...untilLooseObjectsMove, 'none');
  expect(rows(g)).toEqual(['% %', '1 %', '%o%', '%%%']);
  expect(g.status).toBe('playing');
});
