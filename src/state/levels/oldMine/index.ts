import type { Level } from '../../types';
import { allOrNothing } from './allOrNothing';
import { amoebaPit } from './amoebaPit';
import { crossfire } from './crossfire';
import { grandTour } from './grandTour';
import { greed } from './greed';
import { guards } from './guards';
import { lastDrop } from './lastDrop';
import { mill } from './mill';
import { mixedNests } from './mixedNests';
import { nests } from './nests';
import { overgrowth } from './overgrowth';
import { pillars } from './pillars';
import { quickMill } from './quickMill';
import { rockfall } from './rockfall';
import { rooms } from './rooms';
import { shallowDig } from './shallowDig';
import { spiral } from './spiral';
import { swarm } from './swarm';
import { switchbacks } from './switchbacks';
import { tunnels } from './tunnels';

// In playing order.
export const OLD_MINE_LEVELS = {
  shallowDig,
  rockfall,
  rooms,
  nests,
  swarm,
  allOrNothing,
  guards,
  amoebaPit,
  mill,
  crossfire,
  pillars,
  spiral,
  quickMill,
  overgrowth,
  mixedNests,
  tunnels,
  switchbacks,
  lastDrop,
  greed,
  grandTour,
} satisfies Record<string, Level>;
