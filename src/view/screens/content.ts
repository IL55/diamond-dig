import type { CampaignState } from '../../state/types';
import type { ScreenFlow } from './flow';

export const DEATH_SCREEN_DELAY_TICKS = 8;

export interface ScreenContent {
  readonly title: string;
  readonly message: string;
  readonly showControls: boolean;
}

export function screenContent(mode: ScreenFlow['mode'], campaign: CampaignState): ScreenContent | undefined {
  if (mode === 'title') return { title: 'Boulder Dash', message: 'Press 1 for one player or 2 for two players.', showControls: true };
  if (mode === 'paused') return { title: 'Paused', message: 'Press Space to continue.', showControls: true };
  if (campaign.ticksSinceDeath !== undefined && campaign.ticksSinceDeath < DEATH_SCREEN_DELAY_TICKS) return undefined;
  const ending = levelEnding(campaign);
  return ending && { ...ending, showControls: false };
}

function levelEnding(campaign: CampaignState): Pick<ScreenContent, 'title' | 'message'> | undefined {
  const { status, lives, score, levelNumber, levelCount } = campaign;
  switch (status) {
    case 'playing':
      return undefined;
    case 'levelWon':
      return { title: 'Level complete!', message: 'Press Space for the next level.' };
    case 'lifeLost':
      return { title: 'You lost a life', message: `${lives} left. Press Space to try again.` };
    case 'gameOver':
      return {
        title: 'Game over',
        message: `Score: ${score}. You reached level ${levelNumber} of ${levelCount}. Press Space to start again or Esc for the title.`,
      };
    case 'completed':
      return { title: 'You won!', message: `Score: ${score}. Press Space to play again or Esc for the title.` };
  }
}
