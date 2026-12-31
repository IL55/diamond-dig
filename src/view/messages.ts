import type { CampaignState } from '../state/types';

export function messageFor({ status, lives, score }: CampaignState): string {
  switch (status) {
    case 'playing':
      return '';
    case 'levelWon':
      return 'Level complete! Press Space for the next level.';
    case 'lifeLost':
      return `You lost a life, ${lives} left. Press Space to try again.`;
    case 'gameOver':
      return `Game over. Score: ${score}. Press Space to start again.`;
    case 'completed':
      return `You won! Score: ${score}. Press Space to play again.`;
  }
}
