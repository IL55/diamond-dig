import type { CellOf, Position } from '../cave/cell';
import { PUSH_TICKS } from '../constants';
import type { Command } from '../types';
import type { Player, World } from '../world';

/** Pushes a boulder sideways. Returns whether it moved, which takes a few ticks of pushing. */
export function pushBoulder(
  world: World,
  player: Player,
  previousPush: Player['push'],
  direction: Command,
  { x, y }: Position,
  boulder: CellOf<'boulder'>,
): boolean {
  if ((direction !== 'left' && direction !== 'right') || boulder.falling) return false;
  const behind = direction === 'left' ? x - 1 : x + 1;
  if (world.cellAt(behind, y).kind !== 'empty') return false;

  const ticks = previousPush.direction === direction ? previousPush.ticks + 1 : 1;
  if (ticks < PUSH_TICKS) {
    player.push = { direction, ticks };
    return false;
  }
  world.set(behind, y, boulder);
  world.events.push('push');
  return true;
}
