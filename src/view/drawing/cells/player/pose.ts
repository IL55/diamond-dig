import type { Motion } from '../../motion';
import type { Pose } from './sprites';

const STEP_TICKS = 1;
const TAP_TICKS = 2;
const BLINK_PERIOD = 24;
const TAP_PERIOD = 48;
const TAPPING_TICKS = 16;

export function poseFor({ dx, dy }: Pick<Motion, 'dx' | 'dy'>, time: number): Pose {
  const step = isOdd(time / STEP_TICKS) ? 2 : 1;
  if (dx !== 0) return `${dx > 0 ? 'right' : 'left'}${step}`;
  if (dy !== 0) return `${dy > 0 ? 'down' : 'up'}${step}`;
  if (time % BLINK_PERIOD < 1) return 'blink';
  const tapping = time % TAP_PERIOD >= TAP_PERIOD - TAPPING_TICKS;
  return tapping && isOdd(time / TAP_TICKS) ? 'tap' : 'stand';
}

const isOdd = (value: number): boolean => Math.floor(value) % 2 === 1;
