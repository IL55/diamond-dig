import { expect, test } from 'vitest';
import { NO_PROGRESS } from '../../../../src/state/series/progress';
import { parseProgress } from '../../../../src/view/progress/storage';

test('reads saved scores', () => {
  expect(parseProgress('{"version":1,"bestScores":{"first":120}}')).toEqual({ bestScores: { first: 120 } });
});

test.each([null, '', '[]', '5', 'null', '{}', '{"version":99,"bestScores":{"first":1}}', '{"version":1,"bestScores":[1]}'])(
  'treats %j as no progress',
  (text) => {
    expect(parseProgress(text)).toEqual(NO_PROGRESS);
  },
);

test('drops damaged scores and keeps the others', () => {
  const text = '{"version":1,"bestScores":{"first":120,"fireflies":"lots","amoeba":-5}}';
  expect(parseProgress(text)).toEqual({ bestScores: { first: 120 } });
});

test('reads the cave won last, unless it is damaged', () => {
  const saved = (lastWon: unknown) => JSON.stringify({ version: 1, bestScores: { first: 1 }, lastWon });
  expect(parseProgress(saved('first'))).toEqual({ bestScores: { first: 1 }, lastWon: 'first' });
  expect(parseProgress(saved(5))).toEqual({ bestScores: { first: 1 } });
});

test('reads the cave played last, unless it is damaged', () => {
  const saved = (lastPlayed: unknown) => JSON.stringify({ version: 1, bestScores: {}, lastPlayed });
  expect(parseProgress(saved('first'))).toEqual({ bestScores: {}, lastPlayed: 'first' });
  expect(parseProgress(saved(5))).toEqual({ bestScores: {} });
});
