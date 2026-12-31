import { type Direction, STEPS } from '../directions';
import type { Command, GrabCommand } from '../types';
import type { Player, World } from '../world';
import { collectDiamond } from './diamonds';

const GRAB_DIRECTIONS: Readonly<Record<GrabCommand, Direction>> = {
  'grab-up': 'up',
  'grab-down': 'down',
  'grab-left': 'left',
  'grab-right': 'right',
};

export function isGrab(command: Command): command is GrabCommand {
  return command in GRAB_DIRECTIONS;
}

export function grab(world: World, player: Player, command: GrabCommand): void {
  const step = STEPS[GRAB_DIRECTIONS[command]];
  const x = player.x + step.x;
  const y = player.y + step.y;

  switch (world.cellAt(x, y).kind) {
    case 'dirt':
      world.events.push('dig');
      break;
    case 'diamond':
      collectDiamond(world);
      break;
    default:
      return;
  }
  world.clear(x, y);
}
