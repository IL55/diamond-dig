import { type Direction, STEPS, turn } from '../directions';
import { type Cell, type CellOf, STEEL } from './cell';

export type Enemy = CellOf<'firefly' | 'butterfly'>;
export type Side = 'left' | 'right';

export const FOLLOWS: Readonly<Record<Enemy['kind'], Side>> = { firefly: 'left', butterfly: 'right' };

const NOT_A_WALL: ReadonlySet<Cell['kind']> = new Set(['empty', 'player', 'firefly', 'butterfly']);

// An enemy that starts with its wall on the wrong side circles in the open air and never finds it.
export function faceAlongWalls(cells: readonly Cell[], width: number): Cell[] {
  return cells.map((cell, i) => {
    if (cell.kind !== 'firefly' && cell.kind !== 'butterfly') return cell;

    const next = (direction: Direction): Cell => {
      const x = (i % width) + STEPS[direction].x;
      if (x < 0 || x >= width) return STEEL;
      return cells[i + STEPS[direction].x + STEPS[direction].y * width] ?? STEEL;
    };
    const directions = [cell.direction, ...(Object.keys(STEPS) as Direction[])];
    const alongWall = directions.filter((d) => !NOT_A_WALL.has(next(turn(d, FOLLOWS[cell.kind])).kind));
    const direction = alongWall.find((d) => next(d).kind === 'empty') ?? alongWall[0] ?? cell.direction;
    return { ...cell, direction };
  });
}
