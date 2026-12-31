import { expect, test } from 'vitest';
import { game, play, rows } from './helpers';

test('grows sideways, one empty cell per tick', () => {
  const g = play(game(['%  w  %', '%     %', '%%%%%%1']), 'none');
  expect(rows(g)).toEqual(['% www %', '%     %', '%%%%%%1']);
  expect(new Set(g.events)).toEqual(new Set(['grow']));
  expect(rows(play(g, 'none'))[0]).toBe('%wwwww%');
  expect(play(g, 'none').events).toEqual([]);
});

test.each(['.', 'o', '*', '#', 'E', '1'])('does not grow into "%s"', (cell) => {
  const map = [`${cell}w${cell === '1' ? '%' : cell}`, cell === '1' ? '%%%' : '%%1'];
  expect(rows(play(game(map), 'none'))).toEqual(map);
});

test('fills the cell that a player leaves', () => {
  expect(rows(play(game(['w1 ']), 'right'))).toEqual(['ww1']);
});

test('is destroyed by explosions', () => {
  const g = play(game(['%%%%%%', '%.f1.%', '%.w...', '%%%%%%']), 'none');
  expect(rows(g)[2]).toBe('%xxx..');
});
