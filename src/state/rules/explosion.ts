import { type Cell, type CellOf, EMPTY, type ExplosionLeaves } from '../cave/cell';
import { EXPLOSION_TICKS } from '../constants';
import type { World } from '../world';

export function explode(world: World, centreX: number, centreY: number, leaves: ExplosionLeaves): void {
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
      world.setUpdated(x, y, { kind: 'explosion', ticksLeft: EXPLOSION_TICKS, leaves });
    }
  }
}

export function updateExplosion(world: World, x: number, y: number, cell: CellOf<'explosion'>): void {
  const ticksLeft = cell.ticksLeft - 1;
  world.setUpdated(x, y, ticksLeft > 0 ? { ...cell, ticksLeft } : remains(cell.leaves));
}

function remains(leaves: ExplosionLeaves): Cell {
  return leaves === 'diamond' ? { kind: 'diamond', falling: false, looseTicks: 0 } : EMPTY;
}
