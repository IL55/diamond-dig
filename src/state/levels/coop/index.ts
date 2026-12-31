import type { Level } from '../../types';
import { breakout } from './breakout';
import { butterflies } from './butterflies';
import { diamondRain } from './diamondRain';
import { dig } from './dig';
import { fireflies } from './fireflies';
import { guards } from './guards';
import { nestEggs } from './nestEggs';
import { oneWay } from './oneWay';
import { openDoor } from './openDoor';
import { relay } from './relay';
import { together } from './together';
import { yourTurn } from './yourTurn';

// In playing order. The names are saved with the progress, and must differ from those of caves for one player.
export const CO_OP_LEVELS = {
  coopDig: dig,
  coopOpenDoor: openDoor,
  coopFireflies: fireflies,
  coopYourTurn: yourTurn,
  coopDiamondRain: diamondRain,
  coopBreakout: breakout,
  coopButterflies: butterflies,
  coopOneWay: oneWay,
  coopNestEggs: nestEggs,
  coopGuards: guards,
  coopRelay: relay,
  coopTogether: together,
} satisfies Record<string, Level>;
