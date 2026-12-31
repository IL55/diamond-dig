import type { Command } from '../../state/types';

const KEYS: Readonly<Record<string, Command>> = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  KeyW: 'up',
  KeyS: 'down',
  KeyA: 'left',
  KeyD: 'right',
};

export class Keyboard {
  private held: string[] = [];
  private tapped: Command | undefined;

  press(code: string): boolean {
    const command = KEYS[code];
    if (!command) return false;
    if (!this.held.includes(code)) {
      this.held.push(code);
      this.tapped = command;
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
    const command = this.tapped ?? KEYS[this.held.at(-1) ?? ''] ?? 'none';
    this.tapped = undefined;
    return command;
  }
}
