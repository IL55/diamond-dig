import type { World } from '../world';

export function updateGrowingWall(world: World, x: number, y: number): void {
  for (const side of [x - 1, x + 1]) {
    if (world.cellAt(side, y).kind !== 'empty') continue;
    world.setUpdated(side, y, { kind: 'growingWall' });
    world.events.push('grow');
  }
}
