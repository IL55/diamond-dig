import { describe, expect, test } from 'vitest';
import { decodeCode, encodeCode } from '../../../src/net/codes';
import { type Description, buildSdp, parseSdp } from '../../../src/net/sdp';

const offer: Description = {
  type: 'offer',
  ufrag: 'aB+/',
  password: 'abcdefghijklmnopqrstuv+/',
  fingerprint: Array(32).fill('A7').join(':'),
  setup: 'actpass',
  addresses: [
    { kind: 'host', ip: '3f1c.local', port: 50000, priority: 2113937151 },
    { kind: 'srflx', ip: '203.0.113.7', port: 50001, priority: 1677729535 },
    { kind: 'srflx', ip: '2001:db8::1', port: 50002, priority: 1677729534 },
  ],
};

describe('codes', () => {
  test('keep everything that is needed to connect', () => {
    expect(decodeCode(encodeCode(offer), 'offer')).toEqual(offer);
  });

  test('can be pasted with line breaks and other text around them', () => {
    const code = encodeCode(offer);
    expect(decodeCode(`Here it is: ${code.slice(0, 50)}\n  ${code.slice(50)}\n`, 'offer')).toEqual(offer);
  });

  test.each([
    ['empty', () => ''],
    ['cut off', (code: string) => code.slice(0, 80)],
    ['missing its end', (code: string) => code.slice(0, -1)],
    ['changed', (code: string) => code.replace(/^(DD\d+\..{20})./, (_, start) => `${start}${code[start.length] === 'x' ? 'y' : 'x'}`)],
  ])('a code that is %s is reported as damaged', (_, damage) => {
    expect(() => decodeCode(damage(encodeCode(offer)), 'offer')).toThrow('damaged or incomplete');
  });

  test('the wrong kind of code is explained', () => {
    expect(() => decodeCode(encodeCode(offer), 'answer')).toThrow('This is an invite code');
    expect(() => decodeCode(encodeCode({ ...offer, type: 'answer' }), 'offer')).toThrow('This is a reply code');
  });

  test('another version of the game is explained', () => {
    expect(() => decodeCode(encodeCode(offer).replace(/^DD\d+/, 'DD999'), 'offer')).toThrow('different versions');
  });
});

test('a rebuilt session description holds the same details', () => {
  expect(parseSdp('offer', buildSdp(offer))).toEqual(offer);
});

test('addresses for TCP are left out', () => {
  const tcp = 'a=candidate:9 1 tcp 1518280447 192.0.2.1 9 typ host tcptype active\r\n';
  expect(parseSdp('offer', buildSdp(offer) + tcp).addresses).toHaveLength(3);
});
