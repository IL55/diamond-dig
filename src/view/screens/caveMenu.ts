import type { Direction } from '../../state/directions';
import { type Progress, isUnlocked, nextCave } from '../../state/series/progress';
import type { Series } from '../../state/series/types';

export const MENU_COLUMNS = 10;

export interface MenuCave {
  readonly id: string;
  readonly number: number;
  readonly unlocked: boolean;
  readonly bestScore: number | undefined;
}

export interface MenuSeries {
  readonly name: string;
  readonly caves: readonly MenuCave[];
}

interface Place {
  readonly id: string;
  readonly row: number;
  readonly column: number;
}

export class CaveMenu {
  readonly series: readonly MenuSeries[];
  private selected: Place;
  private readonly places: readonly Place[];

  constructor(series: readonly Series[], progress: Progress) {
    this.series = series.map(({ name, caves }) => ({
      name,
      caves: caves.map(({ id }, index) => ({
        id,
        number: index + 1,
        unlocked: isUnlocked(series, progress, id),
        bestScore: progress.bestScores[id],
      })),
    }));
    this.places = unlockedPlaces(this.series);
    const nextId = nextCave(series, progress)?.id;
    const selected = this.places.find(({ id }) => id === nextId) ?? this.places[0];
    if (!selected) throw new Error('There are no caves to choose from');
    this.selected = selected;
  }

  get selectedId(): string {
    return this.selected.id;
  }

  move(direction: Direction): void {
    const step = direction === 'left' || direction === 'up' ? -1 : 1;
    const target =
      direction === 'left' || direction === 'right'
        ? this.places[this.places.indexOf(this.selected) + step]
        : this.closestInNextRow(step);
    if (target) this.selected = target;
  }

  private closestInNextRow(step: 1 | -1): Place | undefined {
    const { row, column } = this.selected;
    const distance = (place: Place) =>
      Math.abs(place.row - row) * MENU_COLUMNS + Math.abs(place.column - column);
    return this.places
      .filter((place) => (place.row - row) * step > 0)
      .sort((a, b) => distance(a) - distance(b))[0];
  }
}

function unlockedPlaces(series: readonly MenuSeries[]): Place[] {
  let firstRow = 0;
  return series.flatMap(({ caves }) => {
    const places = caves.map(({ id, unlocked }, index) => ({
      id,
      unlocked,
      row: firstRow + Math.floor(index / MENU_COLUMNS),
      column: index % MENU_COLUMNS,
    }));
    firstRow += Math.ceil(caves.length / MENU_COLUMNS);
    return places.filter(({ unlocked }) => unlocked);
  });
}
