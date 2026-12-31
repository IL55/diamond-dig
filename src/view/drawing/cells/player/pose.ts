import type { Motion } from '../../motion';
import type { Pose } from './sprites';

const BLINK_PERIOD = 24;
const TAP_PERIOD = 48;
const TAPPING_TICKS = 16;

export function poseFor({ dx, dy }: Pick<Motion, 'dx' | 'dy'>, time: number): Pose {
  const step = time % 1 < 0.5 ? 1 : 2;
  if (dx !== 0) return `${dx > 0 ? 'right' : 'left'}${step}`;
  if (dy !== 0) return `${dy > 0 ? 'down' : 'up'}${step}`;
  if (time % BLINK_PERIOD < 1) return 'blink';
  const tapping = time % TAP_PERIOD >= TAP_PERIOD - TAPPING_TICKS;
  return tapping && Math.floor(time) % 2 === 1 ? 'tap' : 'stand';
}
