import { Game, type Level } from './state/game';
import { draw } from './view/view';

const level: Level = {
  map: `
%%%%%%%%%%%%
%1..o..*...%
%..##..o.*.%
%.*....#..E%
%%%%%%%%%%%%
`,
  timeLimit: 1000,
  diamondsNeeded: 2,
  pointsPerDiamond: 10,
};

const ctx = document.querySelector<HTMLCanvasElement>('#game')?.getContext('2d');
if (!ctx) throw new Error('Canvas is not available');

draw(ctx, new Game(level));
