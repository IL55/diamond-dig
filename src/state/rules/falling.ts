import type { Cell, CellOf, Position } from '../cave/cell';
import { FALL_DELAY_TICKS } from '../constants';
import type { World } from '../world';
import { explodeEnemy } from './enemy';
import { explode } from './explosion';
import { enterMagicWall } from './magicWall';
import { passThroughSlime } from './slime';

type Falling = CellOf<'boulder' | 'diamond'>;

export function updateFalling(world: World, x: number, y: number, cell: Falling): void {
  const target = nextPosition(world, x, y);
  if (target) {
    if (cell.falling || cell.looseTicks >= FALL_DELAY_TICKS) move(world, x, y, target, cell);
    else world.setUpdated(x, y, { ...cell, looseTicks: cell.looseTicks + 1 });
  } else if (cell.falling) {
    hit(world, x, y, cell);
  } else if (world.cellAt(x, y + 1).kind === 'slime') {
    passThroughSlime(world, x, y, cell);
  } else if (cell.looseTicks > 0) {
    world.setUpdated(x, y, { ...cell, looseTicks: 0 });
  }
}

function nextPosition(world: World, x: number, y: number): Position | undefined {
  const below = world.cellAt(x, y + 1);
  if (below.kind === 'empty') return { x, y: y + 1 };
  if (!isRounded(below)) return undefined;
  if (canRoll(world, x, y, -1)) return { x: x - 1, y };
  if (canRoll(world, x, y, 1)) return { x: x + 1, y };
  return undefined;
}

function hit(world: World, x: number, y: number, cell: Falling): void {
  const below = world.cellAt(x, y + 1);
  switch (below.kind) {
    case 'player':
      return explode(world, x, y + 1, 'empty');
    case 'firefly':
    case 'butterfly':
      return explodeEnemy(world, x, y + 1, below);
    case 'magicWall':
      return enterMagicWall(world, x, y, cell);
    default:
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

function move(world: World, x: number, y: number, target: Position, cell: Falling): void {
  world.moveUpdated({ x, y }, target, { ...cell, falling: true, looseTicks: 0 });
}
