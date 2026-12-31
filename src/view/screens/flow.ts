import type { Campaign } from '../../state/campaign';

export class ScreenFlow {
  mode: 'title' | 'playing' | 'paused' = 'title';

  constructor(private readonly campaign: Campaign) {}

  confirm(): void {
    if (this.mode === 'playing') this.campaign.continue();
    else this.mode = 'playing';
  }

  pause(): void {
    if (this.mode === 'playing' && this.campaign.status === 'playing') this.mode = 'paused';
  }

  togglePause(): void {
    if (this.mode === 'paused') this.mode = 'playing';
    else this.pause();
  }

  giveUp(): void {
    if (this.mode === 'playing') this.campaign.giveUp();
  }
}
