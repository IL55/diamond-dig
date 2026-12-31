import type { GameEvent } from '../state/game';

const MUTED_KEY = 'boulder-dash-muted';

interface Tone {
  readonly type: OscillatorType;
  readonly from: number;
  /** Slides to this frequency. Same as `from` when left out. */
  readonly to?: number;
  readonly start?: number;
  readonly length: number;
  readonly volume: number;
}

interface Noise {
  readonly type: 'noise';
  /** Only frequencies below this are heard: low values sound like a rumble. */
  readonly below: number;
  readonly length: number;
  readonly volume: number;
}

const melody = (notes: readonly number[], length: number): Tone[] =>
  notes.map((from, i) => ({ type: 'square', from, start: i * length, length, volume: 0.12 }));

const SOUNDS: Readonly<Record<GameEvent, readonly (Tone | Noise)[]>> = {
  dig: [{ type: 'noise', below: 1800, length: 0.05, volume: 0.15 }],
  collect: [
    { type: 'square', from: 880, length: 0.06, volume: 0.12 },
    { type: 'square', from: 1320, start: 0.06, length: 0.1, volume: 0.12 },
  ],
  push: [{ type: 'triangle', from: 110, to: 80, length: 0.1, volume: 0.3 }],
  land: [
    { type: 'triangle', from: 140, to: 50, length: 0.12, volume: 0.4 },
    { type: 'noise', below: 500, length: 0.06, volume: 0.25 },
  ],
  explode: [
    { type: 'noise', below: 900, length: 0.6, volume: 0.6 },
    { type: 'sawtooth', from: 160, to: 30, length: 0.5, volume: 0.25 },
  ],
  exitOpen: [{ type: 'square', from: 330, to: 1320, start: 0.15, length: 0.35, volume: 0.12 }],
  won: melody([523, 659, 784, 1047], 0.12),
  lost: melody([392, 330, 262, 196], 0.18),
};

/** Schedules the sound for one event. Works with a live or an offline audio context. */
export function playSound(audio: BaseAudioContext, event: GameEvent): void {
  for (const part of SOUNDS[event]) {
    const start = audio.currentTime + ('start' in part ? (part.start ?? 0) : 0);
    const end = start + part.length;

    const gain = audio.createGain();
    gain.gain.setValueAtTime(part.volume, start);
    gain.gain.exponentialRampToValueAtTime(0.001, end); // Fades out, which avoids clicks.
    gain.connect(audio.destination);

    if (part.type === 'noise') {
      const source = audio.createBufferSource();
      source.buffer = createNoise(audio, part.length);
      const filter = audio.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = part.below;
      source.connect(filter).connect(gain);
      source.start(start);
    } else {
      const source = audio.createOscillator();
      source.type = part.type;
      source.frequency.setValueAtTime(part.from, start);
      source.frequency.exponentialRampToValueAtTime(part.to ?? part.from, end);
      source.connect(gain);
      source.start(start);
      source.stop(end);
    }
  }
}

function createNoise(audio: BaseAudioContext, seconds: number): AudioBuffer {
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * seconds), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  return buffer;
}

export class Sound {
  private audio: AudioContext | undefined;
  private isMuted = readMuted();

  get muted(): boolean {
    return this.isMuted;
  }

  /** Must be called from a key press: browsers block sound before that. */
  unlock(): void {
    this.audio ??= new AudioContext();
    if (this.audio.state === 'suspended') void this.audio.resume();
  }

  toggleMute(): void {
    this.isMuted = !this.isMuted;
    try {
      localStorage.setItem(MUTED_KEY, String(this.isMuted));
    } catch {
      // Storage can be blocked. The setting then lasts until the page is closed.
    }
  }

  /** Several events of the same kind in one tick make one sound. */
  play(events: readonly GameEvent[]): void {
    if (this.isMuted || !this.audio) return;
    for (const event of new Set(events)) playSound(this.audio, event);
  }
}

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTED_KEY) === 'true';
  } catch {
    return false;
  }
}
