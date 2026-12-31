import type { Direction } from '../../state/directions';
import type { Command } from '../../state/types';
import type { KeySet } from './keys';

export class Keyboard {
  private held: string[] = [];
  private tapped: { direction: Direction; grab: boolean } | undefined;

  constructor(private readonly keys: KeySet) {}

  press(code: string): boolean {
    const direction = this.keys.directions[code];
    if (!direction && !this.keys.grab.includes(code)) return false;
    if (!this.held.includes(code)) {
      this.held.push(code);
      if (direction) this.tapped = { direction, grab: this.grabHeld };
    }
    return true;
  }

  release(code: string): void {
    this.held = this.held.filter((c) => c !== code);
  }

  releaseAll(): void {
    this.held = [];
    this.tapped = undefined;
  }

  next(): Command {
    const { directions } = this.keys;
    const latestHeld = this.held.filter((code) => code in directions).at(-1);
    const direction = this.tapped?.direction ?? directions[latestHeld ?? ''];
    const grab = this.tapped?.grab || this.grabHeld;
    this.tapped = undefined;
    if (!direction) return 'none';
    return grab ? `grab-${direction}` : direction;
  }

  private get grabHeld(): boolean {
    return this.held.some((code) => this.keys.grab.includes(code));
  }
}
