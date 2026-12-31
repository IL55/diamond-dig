import { expect, test } from 'vitest';
import { Game } from '../../../src/state/game';
import { LEVELS } from '../../../src/state/levels';
import { CO_OP_LEVELS } from '../../../src/state/levels/coop';

test.each(Object.entries(LEVELS))('level %s is valid and has an exit', (_, level) => {
  new Game(level); // Throws when the map is invalid.
  expect(level.map).toContain('E');
});

test('every co-op level has two players', () => {
  expect(Object.keys(CO_OP_LEVELS).length).toBe(12);
  for (const level of Object.values(CO_OP_LEVELS)) expect(new Game(level).players).toHaveLength(2);
});
