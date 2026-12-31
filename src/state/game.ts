import { updateAmoeba } from './rules/amoeba';
import { updateEnemy } from './rules/enemy';
import { updateExplosion } from './rules/explosion';
import { updateFalling } from './rules/falling';
import { updateMagicWalls } from './rules/magicWall';
import { movePlayer } from './rules/player';
import type { Command } from './types';
import { World } from './world';

export class Game extends World {
  tick(commands: readonly Command[]): void {
    if (this.status === 'won') {
      this.events = [];
      return;
    }
    this.startTick();

    if (this.status === 'playing') {
      this.players.forEach((_, i) => movePlayer(this, i, commands[i] ?? 'none'));
      if (this.players.every((p) => p.status === 'exited')) {
        this.finish('won');
        return;
      }
    }

    // Also runs after a loss, so explosions can finish.
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        if (!this.isUpdated(x, y)) this.updateCell(x, y);
      }
    }

    updateAmoeba(this);
    updateMagicWalls(this);

    if (this.status === 'playing') {
      this.timeLeft--;
      if (this.timeLeft <= 0) this.finish('lost');
    }
  }

  private updateCell(x: number, y: number): void {
    const cell = this.cellAt(x, y);
    switch (cell.kind) {
      case 'boulder':
      case 'diamond':
        return updateFalling(this, x, y, cell);
      case 'firefly':
      case 'butterfly':
        return updateEnemy(this, x, y, cell);
      case 'explosion':
        return updateExplosion(this, x, y, cell);
    }
  }
}
