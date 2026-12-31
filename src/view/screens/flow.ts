import type { Campaign } from '../../state/campaign';
import type { Direction } from '../../state/directions';
import type { CaveMenu } from './caveMenu';

export type PlayerCount = 1 | 2;

interface Actions {
  createCampaign(playerCount: PlayerCount, caveId?: string): Campaign;
  createMenu(): CaveMenu;
  eraseProgress(): void;
}

export class ScreenFlow {
  mode: 'title' | 'choosingCave' | 'confirmErase' | 'playing' | 'paused' = 'title';
  campaign: Campaign;
  menu: CaveMenu | undefined;
  private playerCount: PlayerCount = 1;

  constructor(private readonly actions: Actions) {
    this.campaign = actions.createCampaign(1);
  }

  start(playerCount: PlayerCount): void {
    if (this.mode === 'title') this.play(playerCount);
  }

  confirm(): void {
    switch (this.mode) {
      case 'title':
        this.play(1);
        break;
      case 'choosingCave':
        this.play(1, this.menu?.selectedId);
        break;
      case 'paused':
        this.mode = 'playing';
        break;
      case 'playing':
        if (this.campaign.status === 'completed') this.play(this.playerCount);
        else this.campaign.continue();
        break;
    }
  }

  chooseCave(): void {
    if (this.mode !== 'title') return;
    this.menu = this.actions.createMenu();
    this.mode = 'choosingCave';
  }

  moveSelection(direction: Direction): void {
    this.menu?.move(direction);
  }

  pause(): void {
    if (this.mode === 'playing' && this.campaign.status === 'playing') this.mode = 'paused';
  }

  escape(): void {
    if (this.mode === 'paused') this.mode = 'playing';
    else if (this.mode === 'confirmErase' || this.mode === 'choosingCave') this.showTitle();
    else if (['gameOver', 'completed'].includes(this.campaign.status)) this.showTitle();
    else this.pause();
  }

  quit(): void {
    const ended = this.mode === 'playing' && this.campaign.status !== 'playing';
    if (this.mode === 'paused' || ended) this.showTitle();
  }

  askToErase(): void {
    if (this.mode === 'title') this.mode = 'confirmErase';
  }

  confirmErase(): void {
    if (this.mode !== 'confirmErase') return;
    this.actions.eraseProgress();
    this.showTitle();
  }

  giveUp(): void {
    if (this.mode === 'playing') this.campaign.giveUp();
  }

  private play(playerCount: PlayerCount, caveId?: string): void {
    this.campaign = this.actions.createCampaign(playerCount, caveId);
    this.playerCount = this.campaign.game.players.length === 2 ? 2 : 1;
    this.menu = undefined;
    this.mode = 'playing';
  }

  showTitle(): void {
    this.mode = 'title';
    this.menu = undefined;
    this.campaign = this.actions.createCampaign(1);
  }
}
