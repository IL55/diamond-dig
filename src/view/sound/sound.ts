import type { GameEvent } from '../../state/types';
import { SavedSwitch } from '../savedSwitch';
import { playSound } from './play';

export class Sound {
  private audio: AudioContext | undefined;
  private readonly mute = new SavedSwitch('diamond-dig-muted');

  get muted(): boolean {
    return this.mute.on;
  }

  // Browsers block sound until a key is pressed.
  unlock(): void {
    this.audio ??= new AudioContext();
    if (this.audio.state === 'suspended') void this.audio.resume();
  }

  toggleMute(): void {
    this.mute.toggle();
  }

  play(events: readonly GameEvent[]): void {
    if (this.muted || !this.audio) return;
    for (const event of new Set(events)) playSound(this.audio, event);
  }
}
