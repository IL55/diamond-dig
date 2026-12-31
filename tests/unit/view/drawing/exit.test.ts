import { expect, test } from 'vitest';
import { exitLook } from '../../../../src/view/drawing/cells/exit';

const looks = (exitOpen: boolean) =>
  Array.from({ length: 16 }, (_, ticks) => exitLook({ exitOpen, ticks }));

test('a closed exit does not blink', () => {
  expect(new Set(looks(false))).toEqual(new Set(['closed']));
});

test('an open exit blinks with equal time on and off', () => {
  const seen = looks(true);
  expect(seen.filter((look) => look === 'lit')).toHaveLength(8);
  expect(seen.filter((look) => look === 'dim')).toHaveLength(8);
});
