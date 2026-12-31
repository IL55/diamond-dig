import { expect, test } from 'vitest';
import type { Direction } from '../../../../src/state/directions';
import type { Series } from '../../../../src/state/series/types';
import { CaveMenu } from '../../../../src/view/screens/caveMenu';

const level = { map: '1E', timeLimitTicks: 100, diamondsNeeded: 0, pointsPerDiamond: 10 };
const series: Series[] = [
  { name: 'Short', caves: ids('a', 3) },
  { name: 'Long', caves: ids('b', 15) },
];

function ids(prefix: string, count: number) {
  return Array.from({ length: count }, (_, index) => ({ id: `${prefix}${index + 1}`, level }));
}

function menuAfter(completedCount: number): CaveMenu {
  const completed = series.flatMap(({ caves }) => caves.map(({ id }) => id)).slice(0, completedCount);
  return new CaveMenu(series, { bestScores: Object.fromEntries(completed.map((id) => [id, 50])) });
}

function path(menu: CaveMenu, ...directions: Direction[]): string[] {
  return directions.map((direction) => {
    menu.move(direction);
    return menu.selectedId;
  });
}

test('selects the next cave to play at first, or the first cave when all are completed', () => {
  expect(menuAfter(0).selectedId).toBe('a1');
  expect(menuAfter(4).selectedId).toBe('b2');
  expect(menuAfter(18).selectedId).toBe('a1');
});

test('shows locked caves and best scores', () => {
  const [short] = menuAfter(1).series;
  expect(short!.caves).toEqual([
    { id: 'a1', number: 1, unlocked: true, bestScore: 50 },
    { id: 'a2', number: 2, unlocked: true, bestScore: undefined },
    { id: 'a3', number: 3, unlocked: false, bestScore: undefined },
  ]);
});

test('locked caves cannot be selected', () => {
  expect(path(menuAfter(1), 'right', 'down', 'left', 'left', 'up')).toEqual(['a2', 'a2', 'a1', 'a1', 'a1']);
});

test('left and right continue in the neighbouring series', () => {
  expect(path(menuAfter(3), 'left', 'right')).toEqual(['a3', 'b1']);
});

test('up and down go to the closest open cave in the next row', () => {
  expect(path(menuAfter(14), 'up', 'down', 'down')).toEqual(['b2', 'b12', 'b12']);
  expect(path(menuAfter(12), 'up', 'down')).toEqual(['a3', 'b3']);
});
