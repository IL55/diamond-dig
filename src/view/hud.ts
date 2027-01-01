import { TICKS_PER_SECOND } from '../state/constants';
import type { CampaignState } from '../state/types';
import { setText } from './dom';

export function updateHud(campaign: CampaignState, muted: boolean): void {
  const { game } = campaign;
  setText('level', `${campaign.levelNumber}/${campaign.levelCount}`);
  setText('difficulty', String(campaign.difficulty));
  setText('lives', String(campaign.lives));
  setText('diamonds', `${game.diamondsCollected}/${game.diamondsNeeded}`);
  setText('score', String(campaign.score));
  setText('time', String(Math.ceil(game.timeLeft / TICKS_PER_SECOND)));
  setText('sound', muted ? 'off' : 'on');
}
