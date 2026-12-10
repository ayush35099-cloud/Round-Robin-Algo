import assert from 'node:assert/strict';
import test from 'node:test';
import {
  clearStoredProcesses,
  loadProcesses,
  PROCESS_STORAGE_KEY,
  saveProcesses,
} from '../src/utils/processStorage.js';
import { validateProcessInput } from '../src/utils/processValidation.js';
import {
  roundTime,
  validateProcessesForScheduling,
  validateTimeQuantum,
} from '../src/utils/schedulingHelpers.js';

function createMockStorage(initial = {}) {
  const store = { ...initial };
  return {
    getItem: (key) => (key in store ? store[key] : null),
    setItem: (key, val) => {
      store[key] = String(val);
    },
    removeItem: (key) => {
      delete store[key];
    },
  };
}

test('processStorage saves, loads, recovers from malformed JSON, and defaults missing priority', () => {
  globalThis.window = { localStorage: createMockStorage() };

  // Empty
  assert.deepEqual(loadProcesses(), []);

  // Save & Restore
  const list = [
    { id: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
    { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
  ];
  saveProcesses(list);
  assert.deepEqual(loadProcesses(), list);

  // Clear
  clearStoredProcesses();
  assert.deepEqual(loadProcesses(), []);

  // Malformed JSON
  globalThis.window = {
    localStorage: createMockStorage({ [PROCESS_STORAGE_KEY]: '{not-valid-json' }),
  };
  assert.deepEqual(loadProcesses(), []);

  // Non-array JSON
  globalThis.window = {
    localStorage: createMockStorage({ [PROCESS_STORAGE_KEY]: '{"id":"P1"}' }),
  };
  assert.deepEqual(loadProcesses(), []);

  // Mixed valid, legacy (missing priority), non-integer priority, duplicate, and invalid records
  globalThis.window = {
    localStorage: createMockStorage({
      [PROCESS_STORAGE_KEY]: JSON.stringify([
        { id: ' P1 ', arrivalTime: 0, burstTime: 4 }, // missing priority -> defaults to 1
        { id: 'p1', arrivalTime: 1, burstTime: 2 }, // duplicate ID -> skipped
        { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1.5 }, // non-integer priority -> defaults to 1
        { id: 'P3', arrivalTime: -1, burstTime: 3 }, // negative arrival -> skipped
        { id: 'P4', arrivalTime: 0, burstTime: 0 }, // zero burst -> skipped
        { id: '', arrivalTime: 0, burstTime: 2 }, // empty id -> skipped
        null,
      ]),
    }),
  };
  assert.deepEqual(loadProcesses(), [
    { id: 'P1', arrivalTime: 0, burstTime: 4, priority: 1 },
    { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
  ]);
});

test('validateProcessInput enforces boundary values, trims IDs, and rejects non-integer priority', () => {
  const existing = [{ id: 'P1', arrivalTime: 0, burstTime: 5, priority: 1 }];

  // Valid boundary: Arrival = 0, Burst > 0, Priority = 1
  const ok = validateProcessInput(
    { id: ' P2 ', arrivalTime: '0', burstTime: '0.5', priority: '2' },
    existing,
  );
  assert.equal(ok.isValid, true);
  assert.deepEqual(ok.normalized, {
    id: 'P2',
    arrivalTime: 0,
    burstTime: 0.5,
    priority: 2,
  });

  // Duplicate ID (case-insensitive)
  const dup = validateProcessInput(
    { id: 'p1', arrivalTime: '0', burstTime: '3', priority: '1' },
    existing,
  );
  assert.equal(dup.isValid, false);
  assert.match(dup.errors.id, /already exists/i);

  // Editing same ID is allowed
  const editSame = validateProcessInput(
    { id: 'P1', arrivalTime: '1', burstTime: '4', priority: '3' },
    existing,
    'P1',
  );
  assert.equal(editSame.isValid, true);

  // Invalid boundaries: negative arrival, zero/negative burst, 0/negative/fractional priority
  const bad = validateProcessInput(
    { id: '', arrivalTime: '-1', burstTime: '0', priority: '0' },
    existing,
  );
  assert.equal(bad.isValid, false);
  assert.ok(bad.errors.id);
  assert.ok(bad.errors.arrivalTime);
  assert.ok(bad.errors.burstTime);
  assert.ok(bad.errors.priority);

  const fracPrio = validateProcessInput(
    { id: 'P3', arrivalTime: '0', burstTime: '2', priority: '1.5' },
    existing,
  );
  assert.equal(fracPrio.isValid, false);
  assert.match(fracPrio.errors.priority, /positive integer/i);

  const negBurst = validateProcessInput(
    { id: 'P3', arrivalTime: '0', burstTime: '-2', priority: '-2' },
    existing,
  );
  assert.equal(negBurst.isValid, false);
  assert.ok(negBurst.errors.burstTime);
  assert.ok(negBurst.errors.priority);
});

test('validateTimeQuantum, validateProcessesForScheduling, and roundTime handle edge cases safely', () => {
  assert.equal(validateTimeQuantum('').isValid, false);
  assert.equal(validateTimeQuantum('0').isValid, false);
  assert.equal(validateTimeQuantum('-2').isValid, false);
  assert.equal(validateTimeQuantum('abc').isValid, false);
  assert.equal(validateTimeQuantum(Infinity).isValid, false);
  assert.equal(validateTimeQuantum('0.5').isValid, true);
  assert.equal(validateTimeQuantum('2').value, 2);

  assert.equal(validateProcessesForScheduling([]).isValid, false);
  assert.equal(roundTime(0.1 + 0.2), 0.3);
  assert.equal(roundTime(Number.NaN), 0);
  assert.equal(roundTime(1e12), 1e12);
});
