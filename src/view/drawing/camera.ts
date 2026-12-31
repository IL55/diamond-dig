/**
 * Where the left (or top) edge of the screen is in the cave, in pixels.
 * Follows the target and stops at the cave edges. A cave smaller than the screen is centred,
 * which gives a negative offset.
 */
export function cameraOffset(target: number, screen: number, cave: number): number {
  if (cave <= screen) return Math.round((cave - screen) / 2);
  return Math.round(Math.min(Math.max(target - screen / 2, 0), cave - screen));
}
