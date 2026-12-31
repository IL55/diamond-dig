import type { Position } from '../cave/cell';
import type { Command } from '../types';
import { type World, noPush } from '../world';
import { collectDiamond } from './diamonds';
import { pushBoulder } from './pushing';

const STEPS: Readonly<Record<Exclude<Command, 'none'>, Position>> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function movePlayer(world: World, index: number, command: Command): void {
  const player = world.players[index];
  if (!player) return;
  const previousPush = player.push;
  player.push = noPush();
  if (player.status !== 'playing' || command === 'none') return;

  const step = STEPS[command];
  const x = player.x + step.x;
  const y = player.y + step.y;
  const target = world.cellAt(x, y);

  switch (target.kind) {
    case 'empty':
      break;
    case 'dirt':
      world.events.push('dig');
      break;
    case 'diamond':
      collectDiamond(world);
      break;
    case 'boulder':
      if (!pushBoulder(world, player, previousPush, command, { x, y }, target)) return;
      break;
    case 'exit':
      if (!world.exitOpen) return;
      player.status = 'exited';
      break;
    default:
      return;
  }

  world.clear(player.x, player.y);
  player.x = x;
  player.y = y;
  if (player.status === 'playing') world.set(x, y, { kind: 'player', player: index });
}
