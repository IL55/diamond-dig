import type { GameEvent } from '../../state/types';
import { type Noise, SOUNDS, type Tone } from './sounds';

/** Schedules the sound for one event. Works with a live or an offline audio context. */
export function playSound(audio: BaseAudioContext, event: GameEvent): void {
  for (const part of SOUNDS[event]) {
    if (part.type === 'noise') playNoise(audio, part);
    else playTone(audio, part);
  }
}

function playTone(audio: BaseAudioContext, tone: Tone): void {
  const start = audio.currentTime + (tone.start ?? 0);
  const end = start + tone.length;
  const source = audio.createOscillator();
  source.type = tone.type;
  source.frequency.setValueAtTime(tone.from, start);
  source.frequency.exponentialRampToValueAtTime(tone.to ?? tone.from, end);
  source.connect(createFade(audio, tone.volume, start, end));
  source.start(start);
  source.stop(end);
}

function playNoise(audio: BaseAudioContext, noise: Noise): void {
  const start = audio.currentTime;
  const source = audio.createBufferSource();
  source.buffer = createNoise(audio, noise.length);
  const filter = audio.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = noise.below;
  source.connect(filter).connect(createFade(audio, noise.volume, start, start + noise.length));
  source.start(start);
}

/** Volume that fades to silence, which avoids clicks. */
function createFade(audio: BaseAudioContext, volume: number, start: number, end: number): GainNode {
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, start);
  gain.gain.exponentialRampToValueAtTime(0.001, end);
  gain.connect(audio.destination);
  return gain;
}

function createNoise(audio: BaseAudioContext, seconds: number): AudioBuffer {
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * seconds), audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  return buffer;
}
