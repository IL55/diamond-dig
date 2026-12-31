import type { CellOf, ExplosionLeaves } from '../cave/cell';
import { STEPS, turn } from '../directions';
import type { World } from '../world';
import { explode } from './explosion';

export type Enemy = CellOf<'firefly' | 'butterfly'>;

interface EnemyType {
  readonly follows: 'left' | 'right';
  readonly leaves: ExplosionLeaves;
}

const TYPES: Readonly<Record<Enemy['kind'], EnemyType>> = {
  firefly: { follows: 'left', leaves: 'empty' },
  butterfly: { follows: 'right', leaves: 'diamond' },
};

export function explodeEnemy(world: World, x: number, y: number, enemy: Enemy): void {
  explode(world, x, y, TYPES[enemy.kind].leaves);
}

export function updateEnemy(world: World, x: number, y: number, enemy: Enemy): void {
  if (touchesTarget(world, x, y)) return explodeEnemy(world, x, y, enemy);

  const { follows } = TYPES[enemy.kind];
  for (const direction of [turn(enemy.direction, follows), enemy.direction]) {
    const step = STEPS[direction];
    if (world.cellAt(x + step.x, y + step.y).kind === 'empty') {
      world.clear(x, y);
      world.setUpdated(x + step.x, y + step.y, { ...enemy, direction });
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
