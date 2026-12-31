import { createGame } from './state/game';
import { draw } from './view/view';

const ctx = document.querySelector<HTMLCanvasElement>('#game')?.getContext('2d');
if (!ctx) throw new Error('Canvas is not available');

draw(ctx, createGame());
