import type { Campaign } from '../../state/campaign';

export type PlayerCount = 1 | 2;

export class ScreenFlow {
  mode: 'title' | 'confirmErase' | 'playing' | 'paused' = 'title';
  campaign: Campaign;
  private playerCount: PlayerCount = 1;

  constructor(
    private readonly createCampaign: (playerCount: PlayerCount) => Campaign,
    private readonly eraseProgress: () => void,
  ) {
    this.campaign = createCampaign(1);
  }

  start(playerCount: PlayerCount): void {
    if (this.mode !== 'title') return;
    this.playerCount = playerCount;
    this.campaign = this.createCampaign(playerCount);
    this.mode = 'playing';
  }

  confirm(): void {
    if (this.mode === 'title') this.start(1);
    else if (this.mode === 'paused') this.mode = 'playing';
    else if (this.mode === 'playing' && this.campaign.status === 'completed') {
      this.campaign = this.createCampaign(this.playerCount);
    } else if (this.mode === 'playing') this.campaign.continue();
  }

  pause(): void {
    if (this.mode === 'playing' && this.campaign.status === 'playing') this.mode = 'paused';
  }

  escape(): void {
    if (this.mode === 'paused') this.mode = 'playing';
    else if (this.mode === 'confirmErase') this.mode = 'title';
    else if (['gameOver', 'completed'].includes(this.campaign.status)) this.showTitle();
    else this.pause();
  }

  askToErase(): void {
    if (this.mode === 'title') this.mode = 'confirmErase';
  }

  confirmErase(): void {
    if (this.mode !== 'confirmErase') return;
    this.eraseProgress();
    this.showTitle();
  }

  giveUp(): void {
    if (this.mode === 'playing') this.campaign.giveUp();
  }

  private showTitle(): void {
    this.mode = 'title';
    this.campaign = this.createCampaign(1);
  }
}
