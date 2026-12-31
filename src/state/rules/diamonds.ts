import type { World } from '../world';

/** Diamonds and score are shared by all players. */
export function collectDiamond(world: World): void {
  world.diamondsCollected++;
  world.score += world.pointsPerDiamond;
  world.events.push('collect');
  if (world.diamondsCollected === world.diamondsNeeded) world.events.push('exitOpen');
}
