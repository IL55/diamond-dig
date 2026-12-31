export function cameraOffset(target: number, screen: number, cave: number): number {
  if (cave <= screen) return Math.round((cave - screen) / 2);
  return Math.round(Math.min(Math.max(target - screen / 2, 0), cave - screen));
}
