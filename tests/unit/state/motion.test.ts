import { expect, test } from 'vitest';
import { PUSH_TICKS } from '../../../src/state/constants';
import { find, game, play, repeat, untilLooseObjectsMove } from './helpers';

test('reports where the player came from, for one tick only', () => {
  const g = play(game(['1. ']), 'right');
  expect(g.movedFrom(1, 0)).toEqual({ x: 0, y: 0 });
  play(g, 'none');
  expect(g.movedFrom(1, 0)).toBeUndefined();
});

test('reports a pushed boulder', () => {
  const g = play(game(['1o ', '%%%']), ...repeat('right', PUSH_TICKS));
  expect(g.movedFrom(1, 0)).toEqual({ x: 0, y: 0 });
  expect(g.movedFrom(2, 0)).toEqual({ x: 1, y: 0 });
});

test('reports a falling boulder', () => {
  const g = play(game(['o1', ' %', '%%']), ...untilLooseObjectsMove, 'none');
  expect(g.movedFrom(0, 1)).toEqual({ x: 0, y: 0 });
});

test.each([
  ['firefly', 'f'],
  ['butterfly', 'b'],
] as const)('reports a moving %s', (kind, char) => {
  const g = game(['     ', '     ', `  ${char}  `, '     ', '     ', '%%%%%', '1%%%%']);
  play(g, 'none');
  const [at] = find(g, kind);
  expect(g.movedFrom(at!.x, at!.y)).toEqual({ x: 2, y: 2 });
});

test('an explosion does not take over the motion of what it destroys', () => {
  const g = play(game(['%o%', '% %', '%1%', '%%%']), ...untilLooseObjectsMove, 'none', 'none');
  expect(g.status).toBe('lost');
  expect(g.movedFrom(1, 1)).toBeUndefined();
});
