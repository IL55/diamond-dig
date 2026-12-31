import { expect, test } from 'vitest';
import { PUSH_TICKS } from '../../../src/state/constants';
import { game, play, repeat } from './helpers';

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
