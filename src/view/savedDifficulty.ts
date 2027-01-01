import { type Difficulty, EASIEST, isDifficulty } from '../state/difficulty';

const KEY = 'diamond-dig-difficulty';

export class SavedDifficulty {
  private value = read();

  get current(): Difficulty {
    return this.value;
  }

  change(step: 1 | -1): void {
    const next = this.value + step;
    if (!isDifficulty(next)) return;
    this.value = next;
    try {
      localStorage.setItem(KEY, String(next));
    } catch {
      // Storage can be blocked. The setting then lasts until the page is closed.
    }
  }
}

function read(): Difficulty {
  try {
    const saved = Number(localStorage.getItem(KEY));
    return isDifficulty(saved) ? saved : EASIEST;
  } catch {
    return EASIEST;
  }
}
