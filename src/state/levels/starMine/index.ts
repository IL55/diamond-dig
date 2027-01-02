import type { Level } from '../../types';
import { airlock } from './airlock';
import { alienNest } from './alienNest';
import { antennas } from './antennas';
import { cargoBay } from './cargoBay';
import { darkSide } from './darkSide';
import { engineRoom } from './engineRoom';
import { escapePods } from './escapePods';
import { fuelTanks } from './fuelTanks';
import { gravityWell } from './gravityWell';
import { hullBreach } from './hullBreach';
import { lastOrbit } from './lastOrbit';
import { meteorField } from './meteorField';
import { orbits } from './orbits';
import { reactor } from './reactor';
import { solarPanels } from './solarPanels';
import { starburst } from './starburst';

// In playing order.
export const STAR_MINE_LEVELS = {
  airlock,
  reactor,
  antennas,
  meteorField,
  orbits,
  solarPanels,
  cargoBay,
  starburst,
  fuelTanks,
  darkSide,
  gravityWell,
  escapePods,
  engineRoom,
  alienNest,
  hullBreach,
  lastOrbit,
} satisfies Record<string, Level>;
