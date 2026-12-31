import type { Command } from '../../state/types';
import { Keyboard } from './keyboard';
import { SINGLE_PLAYER_KEYS, TWO_PLAYER_KEYS } from './keys';

export class Controls {
  private readonly single = new Keyboard(SINGLE_PLAYER_KEYS);
  private readonly pair = TWO_PLAYER_KEYS.map((keys) => new Keyboard(keys));

  press(code: string): boolean {
    return this.all.map((keyboard) => keyboard.press(code)).includes(true);
  }

  release(code: string): void {
    for (const keyboard of this.all) keyboard.release(code);
  }

  releaseAll(): void {
    for (const keyboard of this.all) keyboard.releaseAll();
  }

  next(playerCount: number): Command[] {
    const single = [this.single.next()];
    const pair = this.pair.map((keyboard) => keyboard.next());
    return playerCount === 1 ? single : pair;
  }

  private get all(): Keyboard[] {
    return [this.single, ...this.pair];
  }
}
