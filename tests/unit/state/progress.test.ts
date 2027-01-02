import { expect, test } from 'vitest';
import { CO_OP_SERIES, SERIES } from '../../../src/state/series';
import { NO_PROGRESS, isCompleted, isUnlocked, nextCave, withStart, withWin } from '../../../src/state/series/progress';
import type { Cave, Series } from '../../../src/state/series/types';

const cave = (id: string): Cave => ({ id, level: SERIES[0]!.caves[0]!.level });
const series: Series[] = [
  { name: 'One', caves: [cave('a'), cave('b')] },
  { name: 'Two', caves: [cave('c'), cave('d')] },
];
const unlocked = (progress = NO_PROGRESS) => ['a', 'b', 'c', 'd'].filter((id) => isUnlocked(series, progress, id));

test('only the first cave of each series is open at the start', () => {
  expect(unlocked()).toEqual(['a', 'c']);
  expect(nextCave(series, NO_PROGRESS)?.id).toBe('a');
});

test('winning a cave opens the next one', () => {
  const afterA = withWin(NO_PROGRESS, 'a', 10);
  expect(unlocked(afterA)).toEqual(['a', 'b', 'c']);
  const afterB = withWin(afterA, 'b', 10);
  expect(unlocked(afterB)).toEqual(['a', 'b', 'c']);
  expect(nextCave(series, afterB)?.id).toBe('c');
});

test('continues in the series played last, then returns to caves left out', () => {
  const afterC = withWin(NO_PROGRESS, 'c', 10);
  expect(unlocked(afterC)).toEqual(['a', 'c', 'd']);
  expect(nextCave(series, afterC)?.id).toBe('d');
  expect(nextCave(series, withWin(afterC, 'd', 10))?.id).toBe('a');
});

test('returns to the cave played last until it is won', () => {
  const won = withWin(withWin(NO_PROGRESS, 'a', 10), 'b', 10);
  const replaying = withStart(won, 'a');
  expect(nextCave(series, replaying)?.id).toBe('a');
  expect(nextCave(series, withWin(replaying, 'a', 20))?.id).toBe('c');
});

test('does not return to a cave that is locked or gone', () => {
  for (const id of ['b', 'x']) expect(nextCave(series, withStart(NO_PROGRESS, id))?.id).toBe('a');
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
  const ids = [...SERIES, ...CO_OP_SERIES].flatMap(({ caves }) => caves.map(({ id }) => id));
  expect(new Set(ids).size).toBe(ids.length);
});
