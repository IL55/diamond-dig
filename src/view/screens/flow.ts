import type { Campaign } from '../../state/campaign';

export type PlayerCount = 1 | 2;

export class ScreenFlow {
  mode: 'title' | 'playing' | 'paused' = 'title';
  campaign: Campaign;

  constructor(private readonly createCampaign: (playerCount: PlayerCount) => Campaign) {
    this.campaign = createCampaign(1);
  }

  start(playerCount: PlayerCount): void {
    if (this.mode !== 'title') return;
    this.campaign = this.createCampaign(playerCount);
    this.mode = 'playing';
  }

  confirm(): void {
    if (this.mode === 'title') this.start(1);
    else if (this.mode === 'paused') this.mode = 'playing';
    else this.campaign.continue();
  }

  pause(): void {
    if (this.mode === 'playing' && this.campaign.status === 'playing') this.mode = 'paused';
  }

  escape(): void {
    if (this.mode === 'paused') this.mode = 'playing';
    else if (['gameOver', 'completed'].includes(this.campaign.status)) this.mode = 'title';
    else this.pause();
  }

  giveUp(): void {
    if (this.mode === 'playing') this.campaign.giveUp();
  }
}
