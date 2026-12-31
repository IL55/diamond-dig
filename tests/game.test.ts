import { expect, test } from 'vitest';
import { createGame } from '../src/state/game';

test('a new game starts at tick 0', () => {
  expect(createGame().tick).toBe(0);
});
