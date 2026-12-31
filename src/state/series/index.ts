import { LEVELS, type LevelName } from '../levels';
import type { Cave, Series } from './types';

const caves = (...names: LevelName[]): Cave[] => names.map((id) => ({ id, level: LEVELS[id] }));

export const SERIES: readonly Series[] = [
  {
    name: 'Introduction',
    caves: caves('first', 'fireflies', 'butterflies', 'magicWall', 'amoeba', 'finale'),
  },
  {
    name: 'The Old Mine',
    caves: caves(
      'shallowDig',
      'rockfall',
      'rooms',
      'nests',
      'allOrNothing',
      'guards',
      'tunnels',
      'pillars',
      'amoebaPit',
      'swarm',
      'greed',
      'mill',
      'spiral',
      'mixedNests',
      'quickMill',
      'switchbacks',
      'crossfire',
      'overgrowth',
      'grandTour',
      'lastDrop',
    ),
  },
];
