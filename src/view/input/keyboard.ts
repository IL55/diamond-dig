import type { Direction } from '../../state/directions';
import type { Command } from '../../state/types';

const DIRECTIONS: Readonly<Record<string, Direction>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
};

const GRAB_KEYS = ['ShiftLeft', 'ShiftRight'];

export class Keyboard {
  private held: string[] = [];
  private tapped: { direction: Direction; grab: boolean } | undefined;

  press(code: string): boolean {
    const direction = DIRECTIONS[code];
    if (!direction && !GRAB_KEYS.includes(code)) return false;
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
    const latestHeld = this.held.filter((code) => code in DIRECTIONS).at(-1);
    const direction = this.tapped?.direction ?? DIRECTIONS[latestHeld ?? ''];
    const grab = this.tapped?.grab || this.grabHeld;
    this.tapped = undefined;
    if (!direction) return 'none';
    return grab ? `grab-${direction}` : direction;
  }

  private get grabHeld(): boolean {
    return this.held.some((code) => GRAB_KEYS.includes(code));
  }
}
