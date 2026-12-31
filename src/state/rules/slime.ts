import type { CellOf } from '../cave/cell';
import type { World } from '../world';

export function passThroughSlime(world: World, x: number, y: number, object: CellOf<'boulder' | 'diamond'>): void {
  if (world.cellAt(x, y + 2).kind !== 'empty' || !world.random.chance(world.settings.slimeChance)) return;
  world.moveUpdated({ x, y }, { x, y: y + 2 }, { ...object, falling: true, looseTicks: 0 });
}
