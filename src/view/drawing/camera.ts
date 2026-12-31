import type { Position } from '../../state/cave/cell';
import type { Size } from './zoom';

// The part of the screen at each edge that the player cannot enter without scrolling.
const EDGE = 0.3;
const EASING_TICKS = 1.2;

export class Camera {
  private target: Position;
  private current: Position;

  constructor(
    player: Position,
    private readonly screen: Size,
    private readonly cave: Size,
    private time: number,
  ) {
    this.target = this.forBothAxes((axis, size) => centred(player[axis], screen[size], cave[size]));
    this.current = this.target;
  }

  follow(player: Position, time: number): Position {
    const { screen, cave, target, current } = this;
    this.target = this.forBothAxes((axis, size) => scrolled(target[axis], player[axis], screen[size], cave[size]));
    const share = 1 - Math.exp(-Math.max(0, time - this.time) / EASING_TICKS);
    this.current = this.forBothAxes((axis) => current[axis] + (this.target[axis] - current[axis]) * share);
    this.time = time;
    return this.current;
  }

  shows({ width, height }: Size): boolean {
    return width === this.screen.width && height === this.screen.height;
  }

  private forBothAxes(offset: (axis: 'x' | 'y', size: 'width' | 'height') => number): Position {
    return { x: offset('x', 'width'), y: offset('y', 'height') };
  }
}

function centred(player: number, screen: number, cave: number): number {
  return insideCave(player - screen / 2, screen, cave);
}

function scrolled(offset: number, player: number, screen: number, cave: number): number {
  return insideCave(clamp(offset, player - screen * (1 - EDGE), player - screen * EDGE), screen, cave);
}

function insideCave(offset: number, screen: number, cave: number): number {
  return cave <= screen ? (cave - screen) / 2 : clamp(offset, 0, cave - screen);
}

const clamp = (value: number, min: number, max: number): number => Math.min(Math.max(value, min), max);
