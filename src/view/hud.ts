import { TICKS_PER_SECOND } from '../state/constants';
import type { CampaignState } from '../state/types';
import { messageFor } from './messages';

function setText(id: string, text: string): void {
  const element = document.getElementById(id);
  if (!element) throw new Error(`The page has no #${id}`);
  if (element.textContent !== text) element.textContent = text;
}

export function updateHud(campaign: CampaignState, muted: boolean): void {
  const { game } = campaign;
  setText('level', `${campaign.levelNumber}/${campaign.levelCount}`);
  setText('lives', String(campaign.lives));
  setText('diamonds', `${game.diamondsCollected}/${game.diamondsNeeded}`);
  setText('score', String(campaign.score));
  setText('time', String(Math.ceil(game.timeLeft / TICKS_PER_SECOND)));
  setText('sound', muted ? 'off' : 'on');
  setText('message', messageFor(campaign));
}
