import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { Connection } from '../../../src/net/connection';
import { connectedPair } from './pair';

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

test('delivers messages, without the pings', () => {
  const { left, right } = connectedPair();
  const received: unknown[] = [];
  right.onMessage = (message) => received.push(message);
  left.send({ hello: 1 });
  vi.advanceTimersByTime(5000);
  expect(received).toEqual([{ hello: 1 }]);
  expect(right.status).toBe('open');
});

test('is silent when nothing arrives, and recovers', () => {
  const { left, cable } = connectedPair();
  cable.broken = true;
  vi.advanceTimersByTime(5000);
  expect(left.status).toBe('silent');
  cable.broken = false;
  vi.advanceTimersByTime(1000);
  expect(left.status).toBe('open');
});

test('is lost after a long silence', () => {
  const { left, cable } = connectedPair();
  cable.broken = true;
  vi.advanceTimersByTime(35_000);
  cable.broken = false;
  vi.advanceTimersByTime(5000);
  expect(left.status).toBe('lost');
});

test('closing one side ends the other', () => {
  const { left, right } = connectedPair();
  left.close();
  expect([left.status, right.status]).toEqual(['lost', 'lost']);
});

test('a channel that refuses to send counts as lost', () => {
  const connection = new Connection({
    send: () => {
      throw new Error('closed');
    },
    close: () => {},
    addEventListener: () => {},
  });
  connection.send({});
  expect(connection.status).toBe('lost');
});
