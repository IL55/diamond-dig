import type { ExplosionLeaves } from '../cave/cell';
import { type Enemy, FOLLOWS } from '../cave/facing';
import { STEPS, turn } from '../directions';
import type { World } from '../world';
import { explode } from './explosion';

const LEAVES: Readonly<Record<Enemy['kind'], ExplosionLeaves>> = { firefly: 'empty', butterfly: 'diamond' };

export function explodeEnemy(world: World, x: number, y: number, enemy: Enemy): void {
  explode(world, x, y, LEAVES[enemy.kind]);
}

export function updateEnemy(world: World, x: number, y: number, enemy: Enemy): void {
  if (touchesTarget(world, x, y)) return explodeEnemy(world, x, y, enemy);

  const follows = FOLLOWS[enemy.kind];
  for (const direction of [turn(enemy.direction, follows), enemy.direction]) {
    const step = STEPS[direction];
    if (world.cellAt(x + step.x, y + step.y).kind === 'empty') {
      world.moveUpdated({ x, y }, { x: x + step.x, y: y + step.y }, { ...enemy, direction });
      return;
    }
  }
  world.setUpdated(x, y, { ...enemy, direction: turn(enemy.direction, follows === 'left' ? 'right' : 'left') });
}

function touchesTarget(world: World, x: number, y: number): boolean {
  return Object.values(STEPS).some((step) => {
    const { kind } = world.cellAt(x + step.x, y + step.y);
    return kind === 'player' || kind === 'amoeba';
  });
}
