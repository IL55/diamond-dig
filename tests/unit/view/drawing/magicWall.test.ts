import { expect, test } from 'vitest';
import { flowingBricks } from '../../../../src/view/drawing/cells/magicWall';
import { TILE } from '../../../../src/view/drawing/tile';

const brightAt = (row: number, time: number) =>
  flowingBricks(row, time).filter(({ bright }) => bright).map(({ x }) => ((x % TILE) + TILE) % TILE)[0]!;

test('neighbouring rows flow in opposite directions', () => {
  expect(brightAt(0, 1) - brightAt(0, 0)).toBeGreaterThan(0);
  expect(brightAt(1, 1) - brightAt(1, 0)).toBeLessThan(0);
});

test.each([0, 1, 2])('row %i covers the cell at any time, and continues in the next one', (row) => {
  for (let time = 0; time < 20; time += 0.3) {
    const bricks = flowingBricks(row, time);
    expect(bricks[0]!.x).toBeLessThanOrEqual(0);
    expect(bricks.at(-1)!.x + TILE / 2).toBeGreaterThanOrEqual(TILE);
    expect(bricks[2]).toEqual({ x: bricks[0]!.x + TILE, bright: bricks[0]!.bright });
  }
});
