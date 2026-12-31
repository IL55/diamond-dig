import { type Channel, Connection } from '../../../src/net/connection';

class FakeChannel implements Channel {
  other!: FakeChannel;
  private readonly listeners: { type: string; listener: (event: { data: unknown }) => void }[] = [];
  private closed = false;

  constructor(private readonly cable: { broken: boolean }) {}

  send(data: string): void {
    if (!this.cable.broken) this.other.emit('message', data);
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    this.other.close();
    this.emit('close');
  }

  addEventListener(type: string, listener: (event: { data: unknown }) => void): void {
    this.listeners.push({ type, listener });
  }

  private emit(type: string, data?: string): void {
    for (const one of this.listeners) if (one.type === type) one.listener({ data });
  }
}

export function connectedPair<Left = unknown, Right = unknown>() {
  const cable = { broken: false };
  const [a, b] = [new FakeChannel(cable), new FakeChannel(cable)];
  a.other = b;
  b.other = a;
  return { left: new Connection<Left, Right>(a), right: new Connection<Right, Left>(b), cable };
}
