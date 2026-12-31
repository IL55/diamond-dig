import { expect, test } from 'vitest';
import { Game } from '../../../src/state/game';
import { LEVELS } from '../../../src/state/levels';

test.each(Object.entries(LEVELS))('level %s is valid and has enough diamonds', (_, level) => {
  new Game(level); // Throws when the map is invalid.
  expect(level.map.split('*').length - 1).toBeGreaterThanOrEqual(level.diamondsNeeded);
  expect(level.map).toContain('E');
});
