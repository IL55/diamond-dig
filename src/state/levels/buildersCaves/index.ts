import type { Level } from '../../types';
import { bigDiamond } from './bigDiamond';
import { bridges } from './bridges';
import { butterflyGarden } from './butterflyGarden';
import { castle } from './castle';
import { checkerboard } from './checkerboard';
import { clockwork } from './clockwork';
import { crown } from './crown';
import { fortress } from './fortress';
import { hourglass } from './hourglass';
import { keyhole } from './keyhole';
import { labyrinth } from './labyrinth';
import { masterpiece } from './masterpiece';
import { millAndNest } from './millAndNest';
import { slimeFountain } from './slimeFountain';
import { staircase } from './staircase';
import { trapGarden } from './trapGarden';

// In playing order.
export const BUILDERS_CAVES_LEVELS = {
  checkerboard,
  keyhole,
  staircase,
  slimeFountain,
  bridges,
  castle,
  butterflyGarden,
  crown,
  hourglass,
  bigDiamond,
  millAndNest,
  trapGarden,
  clockwork,
  labyrinth,
  fortress,
  masterpiece,
} satisfies Record<string, Level>;
