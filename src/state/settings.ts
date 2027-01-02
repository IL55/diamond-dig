import { AMOEBA_GROWTH_CHANCE, AMOEBA_MAX_CELLS, FALL_DELAY_TICKS, MAGIC_WALL_TICKS, SLIME_CHANCE } from './constants';

export interface CaveSettings {
  readonly amoebaGrowthChance: number;
  readonly amoebaMaxCells: number;
  readonly magicWallTicks: number;
  readonly slimeChance: number;
  readonly fallDelayTicks: number;
}

export const DEFAULT_SETTINGS: CaveSettings = {
  amoebaGrowthChance: AMOEBA_GROWTH_CHANCE,
  amoebaMaxCells: AMOEBA_MAX_CELLS,
  magicWallTicks: MAGIC_WALL_TICKS,
  slimeChance: SLIME_CHANCE,
  fallDelayTicks: FALL_DELAY_TICKS,
};
