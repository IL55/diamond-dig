import type { Level } from '../../types';
import { acidLake } from './acidLake';
import { deepWorks } from './deepWorks';
import { dripNest } from './dripNest';
import { drizzle } from './drizzle';
import { honeycomb } from './honeycomb';
import { jungle } from './jungle';
import { lastLight } from './lastLight';
import { lockedRooms } from './lockedRooms';
import { longDrop } from './longDrop';
import { maze } from './maze';
import { overgrown } from './overgrown';
import { quickNest } from './quickNest';
import { sealed } from './sealed';
import { sentries } from './sentries';
import { shelves } from './shelves';
import { shortFuse } from './shortFuse';
import { slimeRain } from './slimeRain';
import { sprouts } from './sprouts';
import { trapdoors } from './trapdoors';
import { twoSieves } from './twoSieves';

// In playing order.
export const SLIME_WORKS_LEVELS = {
  drizzle,
  slimeRain,
  shelves,
  dripNest,
  twoSieves,
  trapdoors,
  sealed,
  quickNest,
  sprouts,
  lastLight,
  shortFuse,
  sentries,
  longDrop,
  maze,
  honeycomb,
  overgrown,
  lockedRooms,
  acidLake,
  jungle,
  deepWorks,
} satisfies Record<string, Level>;
