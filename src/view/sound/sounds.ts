import type { GameEvent } from '../../state/types';

export interface Tone {
  readonly type: OscillatorType;
  readonly from: number;
  /** Slides to this frequency. Same as `from` when left out. */
  readonly to?: number;
  readonly start?: number;
  readonly length: number;
  readonly volume: number;
}

export interface Noise {
  readonly type: 'noise';
  /** Only frequencies below this are heard: low values sound like a rumble. */
  readonly below: number;
  readonly length: number;
  readonly volume: number;
}

const melody = (notes: readonly number[], length: number): Tone[] =>
  notes.map((from, i) => ({ type: 'square', from, start: i * length, length, volume: 0.12 }));

/** What each event sounds like. */
export const SOUNDS: Readonly<Record<GameEvent, readonly (Tone | Noise)[]>> = {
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
