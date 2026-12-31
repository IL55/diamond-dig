import type { Address, Description } from './sdp';

// Raise this whenever codes or messages change, so that different versions of the game do not connect.
const VERSION = 1;
const PATTERN = /DD(\d+)\.([\w-]+)\.([0-9a-z]+)/;
const DAMAGED = 'This code is damaged or incomplete. Copy it again.';

export function encodeCode({ type, ufrag, password, fingerprint, setup, addresses }: Description): string {
  const fields = [type, ufrag, password, fingerprint.replaceAll(':', ''), setup];
  const text = [...fields, ...addresses.map((a) => [a.kind, a.ip, a.port, a.priority].join())].join('|');
  const payload = btoa(text).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
  return `DD${VERSION}.${payload}.${checksum(payload)}`;
}

export function decodeCode(code: string, expected: Description['type']): Description {
  const [, version, payload, check] = code.replace(/\s/g, '').match(PATTERN) ?? [];
  if (!payload) throw new Error(DAMAGED);
  if (Number(version) !== VERSION) {
    throw new Error('You and your friend have different versions of the game. Reload the page on both sides.');
  }
  if (check !== checksum(payload)) throw new Error(DAMAGED);

  const [type, ufrag, password, fingerprint, setup, ...addresses] = atob(
    payload.replaceAll('-', '+').replaceAll('_', '/'),
  ).split('|') as [Description['type'], ...string[]];
  if (type !== expected) {
    throw new Error(expected === 'offer' ? 'This is a reply code. Paste the invite code.' : 'This is an invite code. Paste the reply code.');
  }
  return {
    type,
    ufrag: ufrag!,
    password: password!,
    fingerprint: fingerprint!.match(/../g)!.join(':'),
    setup: setup!,
    addresses: addresses.map(parseAddress),
  };
}

function parseAddress(text: string): Address {
  const [kind, ip, port, priority] = text.split(',');
  return { kind: kind as Address['kind'], ip: ip!, port: Number(port), priority: Number(priority) };
}

function checksum(text: string): string {
  // FNV-1a
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) hash = Math.imul(hash ^ text.charCodeAt(i), 0x01000193);
  return (hash >>> 0).toString(36);
}
