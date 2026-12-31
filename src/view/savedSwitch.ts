export class SavedSwitch {
  private isOn: boolean;

  constructor(private readonly key: string) {
    this.isOn = read(key);
  }

  get on(): boolean {
    return this.isOn;
  }

  toggle(): void {
    this.isOn = !this.isOn;
    try {
      localStorage.setItem(this.key, String(this.isOn));
    } catch {
      // Storage can be blocked. The setting then lasts until the page is closed.
    }
  }
}

function read(key: string): boolean {
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}
