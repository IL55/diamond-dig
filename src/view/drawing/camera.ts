export function cameraOffset(target: number, screen: number, cave: number, zoom = 1): number {
  const offset = cave <= screen ? (cave - screen) / 2 : Math.min(Math.max(target - screen / 2, 0), cave - screen);
  return Math.round(offset * zoom) / zoom;
}
