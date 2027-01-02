import type { ConnectionStatus } from '../../net/connection';
import { type Difficulty, HARDEST } from '../../state/difficulty';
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
      return { title: 'Diamond Dig', message: titleMessage(progressSummary, campaign.difficulty), showControls: true };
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

export function connectionContent(status: ConnectionStatus, started: boolean): ScreenContent | undefined {
  if (status === 'lost') {
    return {
      title: 'Connection lost',
      message: 'Your friend left, or the connection broke.\nPress Space to connect again with new codes, or 0 for the main menu.\nIf the player who sent the invite does so again, the game continues where it stopped.',
      showControls: false,
    };
  }
  if (status === 'silent') {
    return {
      title: 'Waiting for your friend',
      message: 'The connection is not responding at the moment.\nPress 0 to stop waiting and go to the main menu.',
      showControls: false,
    };
  }
  return started ? undefined : { title: 'Connected', message: 'Waiting for the game to start...', showControls: false };
}

function titleMessage(progressSummary: string, difficulty: Difficulty): string {
  const start = 'Press 1 for one player or 2 for two players.\nPress O to play online with a friend.\nPress C to choose a cave.';
  const choice = `Difficulty ${difficulty} of ${HARDEST}: press ← or → to change it.`;
  return progressSummary ? `${progressSummary}\n${start}\nPress E to erase progress.\n${choice}` : `${start}\n${choice}`;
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
      return { title: 'Level complete!', message: `Score: ${score}.\nPress Space for the next level or 0 for the main menu.` };
    case 'lifeLost':
      return { title: 'You lost a life', message: `Score: ${score}. Lives left: ${lives}.\nPress Space to try again or 0 for the main menu.` };
    case 'gameOver':
      return {
        title: 'Game over',
        message: `Score: ${score}. You reached level ${levelNumber} of ${levelCount}. Press Space to start again or 0 for the main menu.`,
      };
    case 'completed':
      return { title: 'You won!', message: `Score: ${score}. Press Space to play on or 0 for the main menu.` };
  }
}
