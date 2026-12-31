import type { Level } from '../../types';
import { butterflies } from './butterflies';
import { dig } from './dig';
import { fireflies } from './fireflies';

export const CO_OP_LEVELS: readonly Level[] = [dig, fireflies, butterflies];
