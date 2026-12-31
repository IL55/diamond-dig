import type { GameEvent } from '../../state/types';
import { readMuted, saveMuted } from './muted';
import { playSound } from './play';

export class Sound {
  private audio: AudioContext | undefined;
  private isMuted = readMuted();

  get muted(): boolean {
    return this.isMuted;
  }

  // Browsers block sound until a key is pressed.
  unlock(): void {
    this.audio ??= new AudioContext();
    if (this.audio.state === 'suspended') void this.audio.resume();
  }

  toggleMute(): void {
    this.isMuted = !this.isMuted;
    saveMuted(this.isMuted);
  }

  play(events: readonly GameEvent[]): void {
    if (this.isMuted || !this.audio) return;
    for (const event of new Set(events)) playSound(this.audio, event);
  }
}
