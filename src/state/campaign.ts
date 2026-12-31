import { START_LIVES } from './constants';
import { Game } from './game';
import { Random } from './random';
import type { CampaignState, CampaignStatus, Command, Level } from './types';

export class Campaign implements CampaignState {
  game: Game;
  levelNumber = 1;
  lives = START_LIVES;
  status: CampaignStatus = 'playing';

  private completedScore = 0;
  private readonly random: Random;

  constructor(
    private readonly levels: readonly Level[],
    seed = 1,
  ) {
    this.random = new Random(seed);
    this.game = this.createGame();
  }

  get levelCount(): number {
    return this.levels.length;
  }

  get score(): number {
    return this.completedScore + this.game.score;
  }

  tick(commands: readonly Command[]): void {
    this.game.tick(commands);
    if (this.status !== 'playing') return;
    if (this.game.status === 'won') this.status = this.levelNumber < this.levelCount ? 'levelWon' : 'completed';
    if (this.game.status === 'lost') this.loseLife();
  }

  giveUp(): void {
    if (this.status === 'playing') this.loseLife();
  }

  continue(): void {
    switch (this.status) {
      case 'playing':
        return;
      case 'levelWon':
        this.completedScore = this.score;
        this.levelNumber++;
        break;
      case 'gameOver':
      case 'completed':
        this.completedScore = 0;
        this.levelNumber = 1;
        this.lives = START_LIVES;
        break;
    }
    this.status = 'playing';
    this.game = this.createGame();
  }

  private loseLife(): void {
    this.lives--;
    this.status = this.lives > 0 ? 'lifeLost' : 'gameOver';
  }

  private createGame(): Game {
    const level = this.levels[this.levelNumber - 1];
    if (!level) throw new Error(`There is no level ${this.levelNumber}`);
    return new Game(level, Math.floor(this.random.next() * 2 ** 32));
  }
}
