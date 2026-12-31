import { type CellOf, EMPTY } from '../cave/cell';
import { EXPLOSION_TICKS } from '../constants';
import type { World } from '../world';

/** Destroys 3x3 cells, except steel walls and the exit. */
export function explode(world: World, centreX: number, centreY: number): void {
  world.events.push('explode');
  for (let y = centreY - 1; y <= centreY + 1; y++) {
    for (let x = centreX - 1; x <= centreX + 1; x++) {
      const cell = world.cellAt(x, y);
      if (cell.kind === 'steel' || cell.kind === 'exit') continue;
      if (cell.kind === 'player') {
        const player = world.players[cell.player];
        if (player) player.status = 'dead';
        world.finish('lost');
      }
      world.setUpdated(x, y, { kind: 'explosion', ticksLeft: EXPLOSION_TICKS });
    }
  }
}

export function updateExplosion(world: World, x: number, y: number, cell: CellOf<'explosion'>): void {
  const ticksLeft = cell.ticksLeft - 1;
  world.setUpdated(x, y, ticksLeft > 0 ? { kind: 'explosion', ticksLeft } : EMPTY);
}
