import type { CellOf } from '../cave/cell';
import { MAGIC_WALL_TICKS } from '../constants';
import type { World } from '../world';

export function enterMagicWall(world: World, x: number, y: number, object: CellOf<'boulder' | 'diamond'>): void {
  world.magicWallTicksLeft ??= MAGIC_WALL_TICKS;
  world.events.push('magic');
  world.clear(x, y);
  if (world.magicWallActive && world.cellAt(x, y + 2).kind === 'empty') {
    world.setUpdated(x, y + 2, { kind: object.kind === 'boulder' ? 'diamond' : 'boulder', falling: true, looseTicks: 0 });
  }
}

export function updateMagicWalls(world: World): void {
  if (world.magicWallTicksLeft) world.magicWallTicksLeft--;
}
