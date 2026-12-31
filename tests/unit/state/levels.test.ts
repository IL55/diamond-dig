import { expect, test } from 'vitest';
import { Game } from '../../../src/state/game';
import { LEVELS } from '../../../src/state/levels';

test.each(Object.entries(LEVELS))('level %s is valid and has an exit', (_, level) => {
  new Game(level); // Throws when the map is invalid.
  expect(level.map).toContain('E');
});
