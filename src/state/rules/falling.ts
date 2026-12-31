import type { Cell, CellOf } from '../cave/cell';
import type { World } from '../world';
import { explodeEnemy } from './enemy';
import { explode } from './explosion';
import { enterMagicWall } from './magicWall';

type Falling = CellOf<'boulder' | 'diamond'>;

export function updateFalling(world: World, x: number, y: number, cell: Falling): void {
  const below = world.cellAt(x, y + 1);
  if (below.kind === 'empty') {
    drop(world, x, y, x, y + 1, cell);
  } else if (cell.falling && below.kind === 'player') {
    explode(world, x, y + 1, 'empty');
  } else if (cell.falling && (below.kind === 'firefly' || below.kind === 'butterfly')) {
    explodeEnemy(world, x, y + 1, below);
  } else if (cell.falling && below.kind === 'magicWall') {
    enterMagicWall(world, x, y, cell);
  } else if (isRounded(below) && canRoll(world, x, y, -1)) {
    drop(world, x, y, x - 1, y, cell);
  } else if (isRounded(below) && canRoll(world, x, y, 1)) {
    drop(world, x, y, x + 1, y, cell);
  } else if (cell.falling) {
    world.setUpdated(x, y, { ...cell, falling: false });
    world.events.push('land');
  }
}

function isRounded(cell: Cell): boolean {
  return cell.kind === 'wall' || ((cell.kind === 'boulder' || cell.kind === 'diamond') && !cell.falling);
}

function canRoll(world: World, x: number, y: number, side: -1 | 1): boolean {
  return world.cellAt(x + side, y).kind === 'empty' && world.cellAt(x + side, y + 1).kind === 'empty';
}

function drop(world: World, x: number, y: number, toX: number, toY: number, cell: Falling): void {
  world.clear(x, y);
  world.setUpdated(toX, toY, { ...cell, falling: true });
}
