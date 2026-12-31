import type { Motion } from '../../motion';
import { TILE } from '../../tile';
import { poseFor } from './pose';
import { type Pose, SPRITES } from './sprites';

const SHARED_COLOURS = { y: '#fffbe0', f: '#ffd9b3', w: '#ffffff', k: '#1a1a1a', b: '#9a6a43' };
const PLAYER_COLOURS = [
  { h: '#ffd23f', d: '#c98f12', s: '#e2572b' },
  { h: '#4fc3f7', d: '#1f86bd', s: '#3f6fe0' },
];

const images = new Map<string, HTMLCanvasElement>();

export function drawPlayer(ctx: CanvasRenderingContext2D, player: number, motion: Motion, time: number): void {
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(imageOf(player, poseFor(motion, time)), 0, 0, TILE, TILE);
}

// Drawing the pixels one by one would leave thin gaps between them while the player moves.
function imageOf(player: number, pose: Pose): HTMLCanvasElement {
  const key = `${player} ${pose}`;
  const image = images.get(key) ?? createImage(SPRITES[pose], { ...SHARED_COLOURS, ...PLAYER_COLOURS[player] });
  images.set(key, image);
  return image;
}

function createImage(sprite: string, colours: Readonly<Record<string, string>>): HTMLCanvasElement {
  const rows = sprite.trim().split('\n');
  const image = document.createElement('canvas');
  image.width = rows[0]!.length;
  image.height = rows.length;
  const ctx = image.getContext('2d')!;
  rows.forEach((row, y) => {
    [...row].forEach((char, x) => {
      const colour = colours[char];
      if (!colour) return;
      ctx.fillStyle = colour;
      ctx.fillRect(x, y, 1, 1);
    });
  });
  return image;
}
