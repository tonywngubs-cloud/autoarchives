/**
 * Shared Utilities Tests
 * Pure function tests for canonicalJson, sha256, verifyHashChain, etc.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  canonicalJson,
  sha256,
  computeEventHash,
  verifyEventHash,
  verifyHashChain,
  findTamperPoint,
  generateId,
  bwpToThebe,
  thebeToBwp,
  formatBwp,
  isValidVin,
  extractVin,
  sleep,
  retry,
  deepClone,
  omit,
  pick,
} from './index';
import type { VehicleEvent, EventPayload } from '../schemas';

describe('canonicalJson', () => {
  it('sorts keys alphabetically', () => {
    const obj = { b: 1, a: 2, c: 3 };
    expect(canonicalJson(obj)).toBe('{"a":2,"b":1,"c":3}');
  });

  it('removes undefined values', () => {
    const obj = { a: 1, b: undefined, c: 3 };
    expect(canonicalJson(obj)).toBe('{"a":1,"c":3}');
  });

  it('handles nested objects', () => {
    const obj = { a: { z: 1, y: 2 }, b: 3 };
    expect(canonicalJson(obj)).toBe('{"a":{"y":2,"z":1},"b":3}');
  });

  it('handles arrays', () => {
    const obj = { items: [3, 1, 2] };
    expect(canonicalJson(obj)).toBe('{"items":[3,1,2]}');
  });

  it('handles arrays of objects', () => {
    const obj = { items: [{ b: 1, a: 2 }, { d: 3, c: 4 }] };
    expect(canonicalJson(obj)).toBe('{"items":[{"a":2,"b":1},{"c":4,"d":3}]}');
  });

  it('handles null values', () => {
    const obj = { a: null, b: 1 };
    expect(canonicalJson(obj)).toBe('{"a":null,"b":1}');
  });

  it('handles boolean values', () => {
    const obj = { a: true, b: false };
    expect(canonicalJson(obj)).toBe('{"a":true,"b":false}');
  });

  it('handles circular references', () => {
    const obj: any = { a: 1 };
    obj.self = obj;
    expect(canonicalJson(obj)).toContain('"[Circular]"');
  });

  it('handles empty object', () => {
    expect(canonicalJson({})).toBe('{}');
  });

  it('handles empty array', () => {
    expect(canonicalJson({ items: [] })).toBe('{"items":[]}');
  });

  it('normalizes number formatting', () => {
    const obj = { int: 42, float: 3.14, negative: -10, zero: 0 };
    expect(canonicalJson(obj)).toBe('{"float":3.14,"int":42,"negative":-10,"zero":0}');
  });

  it('handles special float values', () => {
    const obj = { inf: Infinity, ninf: -Infinity, nan: NaN };
    expect(canonicalJson(obj)).toBe('{"inf":null,"nan":null,"ninf":null}');
  });
});

describe('sha256', () => {
  it('produces consistent 64-char hex output', () => {
    const hash = sha256('test');
    expect(hash).toHaveLength(64);
    expect(hash).toMatch(/^[a-f0-9]{64}$/);
  });

  it('is deterministic', () => {
    expect(sha256('hello')).toBe(sha256('hello'));
  });

  it('produces different hashes for different inputs', () => {
    expect(sha256('a')).not.toBe(sha256('b'));
  });

  it('handles empty string', () => {
    const hash = sha256('');
    expect(hash).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
  });
});

describe('computeEventHash', () => {
  it('produces consistent hash for same inputs', () => {
    const payload: EventPayload = {
      eventType: 'SERVICE',
      date: '2024-01-15',
      mileage: 87450,
      description: 'Major service',
      parts: ['Timing belt', 'Brake pads'],
      photos: [],
      documents: [],
      country: 'BW',
    };

    const hash1 = computeEventHash('prev123', payload, '2024-01-15T10:00:00Z', 'user:123');
    const hash2 = computeEventHash('prev123', payload, '2024-01-15T10:00:00Z', 'user:123');

    expect(hash1).toBe(hash2);
    expect(hash1).toHaveLength(64);
  });

  it('produces different hashes for different payloads', () => {
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service 1', photos: [], documents: [], country: 'BW' };
    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 20000, description: 'Service 2', photos: [], documents: [], country: 'BW' };

    const hash1 = computeEventHash('prev', payload1, '2024-01-15T10:00:00Z', 'user:1');
    const hash2 = computeEventHash('prev', payload2, '2024-01-15T10:00:00Z', 'user:1');

    expect(hash1).not.toBe(hash2);
  });

  it('produces different hashes for different prevHash', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };

    const hash1 = computeEventHash('prev1', payload, '2024-01-15T10:00:00Z', 'user:1');
    const hash2 = computeEventHash('prev2', payload, '2024-01-15T10:00:00Z', 'user:1');

    expect(hash1).not.toBe(hash2);
  });

  it('produces different hashes for different timestamps', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };

    const hash1 = computeEventHash('prev', payload, '2024-01-15T10:00:00Z', 'user:1');
    const hash2 = computeEventHash('prev', payload, '2024-01-15T11:00:00Z', 'user:1');

    expect(hash1).not.toBe(hash2);
  });

  it('produces different hashes for different actor IDs', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };

    const hash1 = computeEventHash('prev', payload, '2024-01-15T10:00:00Z', 'user:1');
    const hash2 = computeEventHash('prev', payload, '2024-01-15T10:00:00Z', 'user:2');

    expect(hash1).not.toBe(hash2);
  });
});

describe('verifyEventHash', () => {
  it('returns true for valid event hash', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };
    const prevHash = 'abc123';
    const timestamp = '2024-01-15T10:00:00Z';
    const actorId = 'user:123';
    const currentHash = computeEventHash(prevHash, payload, timestamp, actorId);

    const event: VehicleEvent = {
      id: 'test-id',
      vin: 'WBAXXXXXXXXXXXXXX',
      eventType: 'SERVICE',
      actor: { role: 'MECHANIC', userId: '123' },
      payload,
      prevHash,
      currentHash,
      verificationStatus: 'PENDING',
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    expect(verifyEventHash(event)).toBe(true);
  });

  it('returns false for tampered payload', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };
    const prevHash = 'abc123';
    const timestamp = '2024-01-15T10:00:00Z';
    const actorId = 'user:123';
    const currentHash = computeEventHash(prevHash, payload, timestamp, actorId);

    const event: VehicleEvent = {
      id: 'test-id',
      vin: 'WBAXXXXXXXXXXXXXX',
      eventType: 'SERVICE',
      actor: { role: 'MECHANIC', userId: '123' },
      payload: { ...payload, mileage: 99999 }, // Tampered
      prevHash,
      currentHash,
      verificationStatus: 'PENDING',
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    expect(verifyEventHash(event)).toBe(false);
  });

  it('returns false for tampered currentHash', () => {
    const payload: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' };
    const prevHash = 'abc123';
    const timestamp = '2024-01-15T10:00:00Z';
    const actorId = 'user:123';
    const currentHash = computeEventHash(prevHash, payload, timestamp, actorId);

    const event: VehicleEvent = {
      id: 'test-id',
      vin: 'WBAXXXXXXXXXXXXXX',
      eventType: 'SERVICE',
      actor: { role: 'MECHANIC', userId: '123' },
      payload,
      prevHash,
      currentHash: 'tampered'.padEnd(64, '0'),
      verificationStatus: 'PENDING',
      createdAt: timestamp,
      updatedAt: timestamp,
    };

    expect(verifyEventHash(event)).toBe(false);
  });
});

describe('verifyHashChain', () => {
  const createValidEvent = (overrides: Partial<VehicleEvent> = {}): VehicleEvent => ({
    id: generateId(),
    vin: 'WBAXXXXXXXXXXXXXX',
    eventType: 'SERVICE',
    actor: { role: 'MECHANIC' },
    payload: { eventType: 'SERVICE', mileage: 10000, description: 'Service', photos: [], documents: [], country: 'BW' },
    prevHash: '0'.repeat(64),
    currentHash: 'abc123',
    verificationStatus: 'PENDING',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    ...overrides,
  });

  it('returns valid for empty chain', () => {
    expect(verifyHashChain([])).toEqual({ valid: true });
  });

  it('returns valid for single genesis event', () => {
    const event = createValidEvent({ prevHash: '0'.repeat(64) });
    // Need to compute correct hash
    const payload = event.payload;
    const currentHash = computeEventHash('0'.repeat(64), payload, event.createdAt, 'role:MECHANIC');
    const validEvent = { ...event, currentHash };

    expect(verifyHashChain([validEvent])).toEqual({ valid: true });
  });

  it('returns invalid if genesis prevHash is not zeros', () => {
    const event = createValidEvent({ prevHash: 'not-zeros', currentHash: 'abc' });
    expect(verifyHashChain([event]).valid).toBe(false);
    expect(verifyHashChain([event]).tamperedIndex).toBe(0);
  });

  it('returns invalid if genesis hash is wrong', () => {
    const event = createValidEvent({ prevHash: '0'.repeat(64), currentHash: 'wrong' });
    expect(verifyHashChain([event]).valid).toBe(false);
    expect(verifyHashChain([event]).tamperedIndex).toBe(0);
  });

  it('returns valid for properly linked chain', () => {
    const events: VehicleEvent[] = [];

    // Genesis
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'First', photos: [], documents: [], country: 'BW' };
    const hash1 = computeEventHash('0'.repeat(64), payload1, '2024-01-15T10:00:00Z', 'role:MECHANIC');
    events.push(createValidEvent({
      id: '1',
      payload: payload1,
      prevHash: '0'.repeat(64),
      currentHash: hash1,
      createdAt: '2024-01-15T10:00:00Z',
    }));

    // Second event
    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 15000, description: 'Second', photos: [], documents: [], country: 'BW' };
    const hash2 = computeEventHash(hash1, payload2, '2024-01-16T10:00:00Z', 'role:MECHANIC');
    events.push(createValidEvent({
      id: '2',
      payload: payload2,
      prevHash: hash1,
      currentHash: hash2,
      createdAt: '2024-01-16T10:00:00Z',
    }));

    // Third event
    const payload3: EventPayload = { eventType: 'SERVICE', mileage: 20000, description: 'Third', photos: [], documents: [], country: 'BW' };
    const hash3 = computeEventHash(hash2, payload3, '2024-01-17T10:00:00Z', 'role:MECHANIC');
    events.push(createValidEvent({
      id: '3',
      payload: payload3,
      prevHash: hash2,
      currentHash: hash3,
      createdAt: '2024-01-17T10:00:00Z',
    }));

    expect(verifyHashChain(events)).toEqual({ valid: true });
  });

  it('detects broken chain linkage', () => {
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'First', photos: [], documents: [], country: 'BW' };
    const hash1 = computeEventHash('0'.repeat(64), payload1, '2024-01-15T10:00:00Z', 'role:MECHANIC');

    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 15000, description: 'Second', photos: [], documents: [], country: 'BW' };
    const hash2 = computeEventHash('different-hash', payload2, '2024-01-16T10:00:00Z', 'role:MECHANIC'); // Wrong prevHash

    const events = [
      createValidEvent({ id: '1', payload: payload1, prevHash: '0'.repeat(64), currentHash: hash1, createdAt: '2024-01-15T10:00:00Z' }),
      createValidEvent({ id: '2', payload: payload2, prevHash: 'different-hash', currentHash: hash2, createdAt: '2024-01-16T10:00:00Z' }),
    ];

    const result = verifyHashChain(events);
    expect(result.valid).toBe(false);
    expect(result.tamperedIndex).toBe(1);
  });

  it('detects tampered middle event (payload modified after hash computed)', () => {
    // Create a valid chain first
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'First', photos: [], documents: [], country: 'BW' };
    const hash1 = computeEventHash('0'.repeat(64), payload1, '2024-01-15T10:00:00Z', 'role:MECHANIC');

    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 15000, description: 'Second', photos: [], documents: [], country: 'BW' };
    const hash2 = computeEventHash(hash1, payload2, '2024-01-16T10:00:00Z', 'role:MECHANIC');

    const payload3: EventPayload = { eventType: 'SERVICE', mileage: 20000, description: 'Third', photos: [], documents: [], country: 'BW' };
    const hash3 = computeEventHash(hash2, payload3, '2024-01-17T10:00:00Z', 'role:MECHANIC');

    const events: VehicleEvent[] = [
      createValidEvent({ id: '1', payload: payload1, prevHash: '0'.repeat(64), currentHash: hash1, createdAt: '2024-01-15T10:00:00Z' }),
      createValidEvent({ id: '2', payload: payload2, prevHash: hash1, currentHash: hash2, createdAt: '2024-01-16T10:00:00Z' }),
      createValidEvent({ id: '3', payload: payload3, prevHash: hash2, currentHash: hash3, createdAt: '2024-01-17T10:00:00Z' }),
    ];

    // Now TAMPER: modify the payload of event 2 AFTER its hash was computed
    // This simulates someone changing the data in the database without updating the hash
    (events[1].payload as any).mileage = 99999;

    const result = verifyHashChain(events);
    expect(result.valid).toBe(false);
    expect(result.tamperedIndex).toBe(1);
  });
});

describe('findTamperPoint', () => {
  it('returns null for valid chain', () => {
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'First', photos: [], documents: [], country: 'BW' };
    const hash1 = computeEventHash('0'.repeat(64), payload1, '2024-01-15T10:00:00Z', 'role:MECHANIC');

    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 15000, description: 'Second', photos: [], documents: [], country: 'BW' };
    const hash2 = computeEventHash(hash1, payload2, '2024-01-16T10:00:00Z', 'role:MECHANIC');

    const events: VehicleEvent[] = [
      { id: '1', vin: 'WBAXXXXXXXXXXXXXX', eventType: 'SERVICE', actor: { role: 'MECHANIC' }, payload: payload1, prevHash: '0'.repeat(64), currentHash: hash1, verificationStatus: 'PENDING', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
      { id: '2', vin: 'WBAXXXXXXXXXXXXXX', eventType: 'SERVICE', actor: { role: 'MECHANIC' }, payload: payload2, prevHash: hash1, currentHash: hash2, verificationStatus: 'PENDING', createdAt: '2024-01-16T10:00:00Z', updatedAt: '2024-01-16T10:00:00Z' },
    ];

    expect(findTamperPoint(events)).toBeNull();
  });

  it('returns correct tamper index (payload modified after hash computed)', () => {
    // Create a valid chain first
    const payload1: EventPayload = { eventType: 'SERVICE', mileage: 10000, description: 'First', photos: [], documents: [], country: 'BW' };
    const hash1 = computeEventHash('0'.repeat(64), payload1, '2024-01-15T10:00:00Z', 'role:MECHANIC');

    const payload2: EventPayload = { eventType: 'SERVICE', mileage: 15000, description: 'Second', photos: [], documents: [], country: 'BW' };
    const hash2 = computeEventHash(hash1, payload2, '2024-01-16T10:00:00Z', 'role:MECHANIC');

    const events: VehicleEvent[] = [
      { id: '1', vin: 'WBAXXXXXXXXXXXXXX', eventType: 'SERVICE', actor: { role: 'MECHANIC' }, payload: payload1, prevHash: '0'.repeat(64), currentHash: hash1, verificationStatus: 'PENDING', createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
      { id: '2', vin: 'WBAXXXXXXXXXXXXXX', eventType: 'SERVICE', actor: { role: 'MECHANIC' }, payload: payload2, prevHash: hash1, currentHash: hash2, verificationStatus: 'PENDING', createdAt: '2024-01-16T10:00:00Z', updatedAt: '2024-01-16T10:00:00Z' },
    ];

    // Now TAMPER: modify the payload of event 2 AFTER its hash was computed
    (events[1].payload as any).mileage = 99999;

    expect(findTamperPoint(events)).toBe(1);
  });
});

describe('generateId', () => {
  it('generates UUID-like strings', () => {
    const id = generateId();
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
  });

  it('generates different IDs each call', () => {
    const ids = new Set();
    for (let i = 0; i < 100; i++) {
      ids.add(generateId());
    }
    expect(ids.size).toBe(100);
  });
});

describe('Currency utilities', () => {
  describe('bwpToThebe', () => {
    it('converts BWP to thebe', () => {
      expect(bwpToThebe(49)).toBe(4900);
      expect(bwpToThebe(100.50)).toBe(10050);
      expect(bwpToThebe(0)).toBe(0);
    });
  });

  describe('thebeToBwp', () => {
    it('converts thebe to BWP string', () => {
      expect(thebeToBwp(4900)).toBe('49.00');
      expect(thebeToBwp(10050)).toBe('100.50');
      expect(thebeToBwp(0)).toBe('0.00');
    });
  });

  describe('formatBwp', () => {
    it('formats thebe as BWP currency', () => {
      expect(formatBwp(4900)).toBe('P49.00');
      expect(formatBwp(10050)).toBe('P100.50');
    });
  });
});

describe('VIN utilities', () => {
  describe('isValidVin', () => {
    it('accepts valid VINs', () => {
      expect(isValidVin('WBAXXXXXXXXXXXXXX')).toBe(true);
      expect(isValidVin('1HGBH41JXMN109186')).toBe(true);
      expect(isValidVin('VF1XXXXXXXXXXXXXX')).toBe(true);
    });

    it('rejects invalid VINs', () => {
      expect(isValidVin('INVALID')).toBe(false);
      expect(isValidVin('WBAXXXXXXXXXXXXX')).toBe(false); // 16 chars
      expect(isValidVin('WBAXXXXXXXXXXXXXXX')).toBe(false); // 18 chars
      expect(isValidVin('WBAXXXXXXXXXXXXXI')).toBe(false); // Contains I
      expect(isValidVin('WBAXXXXXXXXXXXXXO')).toBe(false); // Contains O
      expect(isValidVin('WBAXXXXXXXXXXXXXQ')).toBe(false); // Contains Q
      expect(isValidVin('')).toBe(false);
    });
  });

  describe('extractVin', () => {
    it('extracts VIN from various formats', () => {
      expect(extractVin('WBAXXXXXXXXXXXXXX')).toBe('WBAXXXXXXXXXXXXXX');
      expect(extractVin('  wbaxxxxxxxxxxxxxx  ')).toBe('WBAXXXXXXXXXXXXXX');
      expect(extractVin('WBA XXXXXXXXXXXXXX')).toBe('WBAXXXXXXXXXXXXXX'); // 17 chars after removing space
    });

    it('returns null for invalid input', () => {
      expect(extractVin('INVALID')).toBeNull();
      expect(extractVin('')).toBeNull();
    });
  });
});

describe('sleep', () => {
  it('resolves after specified time', async () => {
    const start = Date.now();
    await sleep(50);
    const elapsed = Date.now() - start;
    expect(elapsed).toBeGreaterThanOrEqual(40); // Allow some tolerance
  });
});

describe('retry', () => {
  it('succeeds on first attempt', async () => {
    const fn = vi.fn().mockResolvedValue('success');
    const result = await retry(fn, { maxAttempts: 3 });
    expect(result).toBe('success');
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('retries on failure and succeeds', async () => {
    const fn = vi.fn()
      .mockRejectedValueOnce(new Error('fail 1'))
      .mockRejectedValueOnce(new Error('fail 2'))
      .mockResolvedValue('success');

    const result = await retry(fn, { maxAttempts: 3, baseDelay: 10 });
    expect(result).toBe('success');
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it('throws after max attempts', async () => {
    const fn = vi.fn().mockRejectedValue(new Error('always fails'));
    await expect(retry(fn, { maxAttempts: 3, baseDelay: 10 })).rejects.toThrow('always fails');
    expect(fn).toHaveBeenCalledTimes(3);
  });
});

describe('deepClone', () => {
  it('creates deep copy of object', () => {
    const original = { a: 1, b: { c: 2 }, arr: [1, 2, 3] };
    const cloned = deepClone(original);

    expect(cloned).toEqual(original);
    expect(cloned).not.toBe(original);
    expect(cloned.b).not.toBe(original.b);
    expect(cloned.arr).not.toBe(original.arr);
  });

  it('handles arrays', () => {
    const original = [1, { a: 2 }, [3, 4]];
    const cloned = deepClone(original);
    expect(cloned).toEqual(original);
    expect(cloned[1]).not.toBe(original[1]);
  });
});

describe('omit', () => {
  it('removes specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = omit(obj, ['b']);
    expect(result).toEqual({ a: 1, c: 3 });
  });

  it('handles multiple keys', () => {
    const obj = { a: 1, b: 2, c: 3, d: 4 };
    const result = omit(obj, ['b', 'd']);
    expect(result).toEqual({ a: 1, c: 3 });
  });

  it('does not mutate original', () => {
    const obj = { a: 1, b: 2 };
    omit(obj, ['b']);
    expect(obj).toEqual({ a: 1, b: 2 });
  });
});

describe('pick', () => {
  it('selects specified keys', () => {
    const obj = { a: 1, b: 2, c: 3 };
    const result = pick(obj, ['a', 'c']);
    expect(result).toEqual({ a: 1, c: 3 });
  });

  it('handles non-existent keys gracefully', () => {
    const obj = { a: 1, b: 2 };
    const result = pick(obj, ['a', 'c' as any]);
    expect(result).toEqual({ a: 1 });
  });
});