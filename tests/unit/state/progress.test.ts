import { expect, test } from 'vitest';
import { SERIES } from '../../../src/state/series';
import { NO_PROGRESS, isCompleted, isUnlocked, nextCave, withWin } from '../../../src/state/series/progress';
import type { Cave, Series } from '../../../src/state/series/types';

const cave = (id: string): Cave => ({ id, level: SERIES[0]!.caves[0]!.level });
const series: Series[] = [
  { name: 'One', caves: [cave('a'), cave('b')] },
  { name: 'Two', caves: [cave('c'), cave('d')] },
];
const unlocked = (progress = NO_PROGRESS) => ['a', 'b', 'c', 'd'].filter((id) => isUnlocked(series, progress, id));

test('only the first cave is open at the start', () => {
  expect(unlocked()).toEqual(['a']);
  expect(nextCave(series, NO_PROGRESS)?.id).toBe('a');
});

test('winning a cave opens the next one, also in the next series', () => {
  const afterA = withWin(NO_PROGRESS, 'a', 10);
  expect(unlocked(afterA)).toEqual(['a', 'b']);
  const afterB = withWin(afterA, 'b', 10);
  expect(unlocked(afterB)).toEqual(['a', 'b', 'c']);
  expect(nextCave(series, afterB)?.id).toBe('c');
});

test('there is no next cave when all are completed', () => {
  const all = ['a', 'b', 'c', 'd'].reduce((progress, id) => withWin(progress, id, 1), NO_PROGRESS);
  expect(nextCave(series, all)).toBeUndefined();
});

test('keeps the best score', () => {
  const progress = withWin(withWin(withWin(NO_PROGRESS, 'a', 10), 'a', 30), 'a', 20);
  expect(progress.bestScores).toEqual({ a: 30 });
});

test('a win without points still counts as completed', () => {
  expect(isCompleted(withWin(NO_PROGRESS, 'a', 0), 'a')).toBe(true);
});

test('unknown caves are locked', () => {
  expect(isUnlocked(series, NO_PROGRESS, 'x')).toBe(false);
});

test('cave ids are unique', () => {
  const ids = SERIES.flatMap(({ caves }) => caves.map(({ id }) => id));
  expect(new Set(ids).size).toBe(ids.length);
});
