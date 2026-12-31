import type { CampaignState } from '../../state/types';
import type { ScreenFlow } from './flow';

export const DEATH_SCREEN_DELAY_TICKS = 8;

export interface ScreenContent {
  readonly title: string;
  readonly message: string;
  readonly showControls: boolean;
}

export function screenContent(
  mode: ScreenFlow['mode'],
  campaign: CampaignState,
  progressSummary = '',
): ScreenContent | undefined {
  switch (mode) {
    case 'title':
      return { title: 'Diamond Dig', message: titleMessage(progressSummary), showControls: true };
    case 'choosingCave':
      return {
        title: 'Choose a cave',
        message: 'Arrows to select, Space to play, Esc to go back.',
        showControls: false,
      };
    case 'confirmErase':
      return {
        title: 'Erase progress?',
        message: 'Only the first cave of each series will stay open. Press Y to erase or Esc to keep.',
        showControls: false,
      };
    case 'paused':
      return { title: 'Paused', message: 'Press Space to continue or 0 for the main menu.', showControls: true };
    case 'playing':
      return endingContent(campaign);
  }
}

function titleMessage(progressSummary: string): string {
  const start = 'Press 1 for one player or 2 for two players.\nPress C to choose a cave.';
  return progressSummary ? `${progressSummary}\n${start}\nPress E to erase progress.` : start;
}

function endingContent(campaign: CampaignState): ScreenContent | undefined {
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
      return { title: 'Level complete!', message: 'Press Space for the next level or 0 for the main menu.' };
    case 'lifeLost':
      return { title: 'You lost a life', message: `${lives} left. Press Space to try again or 0 for the main menu.` };
    case 'gameOver':
      return {
        title: 'Game over',
        message: `Score: ${score}. You reached level ${levelNumber} of ${levelCount}. Press Space to start again or 0 for the main menu.`,
      };
    case 'completed':
      return { title: 'You won!', message: `Score: ${score}. Press Space to play on or 0 for the main menu.` };
  }
}
