import type { Cell, Position } from '../cave/cell';
import { AMOEBA_GROWTH_CHANCE, AMOEBA_MAX_CELLS } from '../constants';
import { STEPS } from '../directions';
import type { World } from '../world';

export function updateAmoeba(world: World): void {
  const amoeba = findAmoeba(world);
  if (amoeba.length === 0) return;

  if (amoeba.length >= AMOEBA_MAX_CELLS) {
    replaceAll(world, amoeba, { kind: 'boulder', falling: false, looseTicks: 0 });
  } else if (amoeba.every((cell) => freeNeighbours(world, cell).length === 0)) {
    replaceAll(world, amoeba, { kind: 'diamond', falling: false, looseTicks: 0 });
  } else {
    for (const cell of amoeba) {
      if (!world.random.chance(AMOEBA_GROWTH_CHANCE)) continue;
      const target = world.random.pick(freeNeighbours(world, cell));
      if (target) world.set(target.x, target.y, { kind: 'amoeba' });
    }
  }
}

function findAmoeba(world: World): Position[] {
  const found: Position[] = [];
  for (let y = 0; y < world.height; y++) {
    for (let x = 0; x < world.width; x++) {
      if (world.cellAt(x, y).kind === 'amoeba') found.push({ x, y });
    }
  }
  return found;
}

function freeNeighbours(world: World, { x, y }: Position): Position[] {
  return Object.values(STEPS)
    .map((step) => ({ x: x + step.x, y: y + step.y }))
    .filter((p) => ['empty', 'dirt'].includes(world.cellAt(p.x, p.y).kind));
}

function replaceAll(world: World, positions: readonly Position[], cell: Cell): void {
  for (const { x, y } of positions) world.set(x, y, cell);
}
