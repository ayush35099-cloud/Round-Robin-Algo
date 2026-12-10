import assert from 'node:assert/strict';
import test from 'node:test';
import { runRoundRobin } from '../src/algorithms/roundRobin.js';

test('Test Case 1: standard multi-process Round Robin with Q=2', () => {
  const processes = [
    { id: 'P1', arrivalTime: 0, burstTime: 5 },
    { id: 'P2', arrivalTime: 1, burstTime: 3 },
    { id: 'P3', arrivalTime: 2, burstTime: 1 },
  ];

  const result = runRoundRobin(processes, 2);

  assert.deepEqual(result.executionSequence, [
    'P1',
    'P2',
    'P3',
    'P1',
    'P2',
    'P1',
  ]);
  assert.deepEqual(result.completionTimes, { P1: 9, P2: 8, P3: 5 });

  const byId = Object.fromEntries(
    result.processResults.map((item) => [item.id, item]),
  );
  assert.equal(byId.P1.waitingTime, 4);
  assert.equal(byId.P2.waitingTime, 4);
  assert.equal(byId.P3.waitingTime, 2);

  assert.equal(byId.P1.turnaroundTime, 9);
  assert.equal(byId.P2.turnaroundTime, 7);
  assert.equal(byId.P3.turnaroundTime, 3);

  assert.deepEqual(result.summary, {
    totalProcesses: 3,
    timeQuantum: 2,
    totalSimulationTime: 9,
    totalBusyTime: 9,
    totalIdleTime: 0,
    contextSwitches: 5,
  });
});

test('Test Case 2: initial CPU idle period and exact slice-boundary arrival', () => {
  const processes = [
    { id: 'P1', arrivalTime: 3, burstTime: 4 },
    { id: 'P2', arrivalTime: 5, burstTime: 2 },
  ];

  const result = runRoundRobin(processes, 2);

  assert.deepEqual(result.idleIntervals, [
    { startTime: 0, endTime: 3, duration: 3 },
  ]);
  // P2 arrives at t=5 (exact end of P1's first slice), so P2 runs before P1 is requeued
  assert.deepEqual(result.executionSequence, ['P1', 'P2', 'P1']);
  assert.deepEqual(result.completionTimes, { P1: 9, P2: 7 });
  assert.deepEqual(result.summary, {
    totalProcesses: 2,
    timeQuantum: 2,
    totalSimulationTime: 9,
    totalBusyTime: 6,
    totalIdleTime: 3,
    contextSwitches: 2,
  });
});

test('Single process executes across multiple quanta with 0 context switches', () => {
  const result = runRoundRobin([{ id: 'P1', arrivalTime: 0, burstTime: 5 }], 2);

  assert.deepEqual(result.segments, [
    { processId: 'P1', startTime: 0, endTime: 2, duration: 2 },
    { processId: 'P1', startTime: 2, endTime: 4, duration: 2 },
    { processId: 'P1', startTime: 4, endTime: 5, duration: 1 },
  ]);
  assert.equal(result.completionTimes.P1, 5);
  assert.equal(result.summary.contextSwitches, 0);
});

test('Equal arrival times preserve original input order deterministically', () => {
  const processes = [
    { id: 'P2', arrivalTime: 0, burstTime: 3 },
    { id: 'P1', arrivalTime: 0, burstTime: 3 },
    { id: 'P3', arrivalTime: 0, burstTime: 2 },
  ];

  const result = runRoundRobin(processes, 2);
  assert.deepEqual(result.executionSequence, ['P2', 'P1', 'P3', 'P2', 'P1']);
});

test('Burst time smaller than and equal to time quantum', () => {
  const processes = [
    { id: 'P1', arrivalTime: 0, burstTime: 2 },
    { id: 'P2', arrivalTime: 0, burstTime: 4 },
  ];

  const result = runRoundRobin(processes, 4);
  assert.deepEqual(result.executionSequence, ['P1', 'P2']);
  assert.deepEqual(result.completionTimes, { P1: 2, P2: 6 });
});

test('Multiple CPU idle gaps between sparse arrivals', () => {
  const processes = [
    { id: 'P1', arrivalTime: 2, burstTime: 2 },
    { id: 'P2', arrivalTime: 8, burstTime: 3 },
  ];

  const result = runRoundRobin(processes, 2);
  assert.deepEqual(result.idleIntervals, [
    { startTime: 0, endTime: 2, duration: 2 },
    { startTime: 4, endTime: 8, duration: 4 },
  ]);
  assert.equal(result.summary.totalIdleTime, 6);
  assert.equal(result.summary.totalBusyTime, 5);
  assert.equal(result.summary.totalSimulationTime, 11);
});

test('Fractional positive burst times and time quantum remain floating-point safe', () => {
  const processes = [
    { id: 'P1', arrivalTime: 0, burstTime: 0.3 },
    { id: 'P2', arrivalTime: 0.1, burstTime: 0.2 },
  ];

  const result = runRoundRobin(processes, 0.1);
  assert.deepEqual(result.executionSequence, ['P1', 'P2', 'P1', 'P2', 'P1']);
  assert.equal(result.completionTimes.P1, 0.5);
  assert.equal(result.completionTimes.P2, 0.4);
  assert.equal(result.summary.totalSimulationTime, 0.5);
});

test('Rejects empty process list and invalid time quantum', () => {
  assert.throws(() => runRoundRobin([], 2), /at least one process/i);
  assert.throws(
    () => runRoundRobin([{ id: 'P1', arrivalTime: 0, burstTime: 3 }], 0),
    /positive number/i,
  );
  assert.throws(
    () => runRoundRobin([{ id: 'P1', arrivalTime: 0, burstTime: 3 }], -1),
    /positive number/i,
  );
  assert.throws(
    () => runRoundRobin([{ id: 'P1', arrivalTime: 0, burstTime: 3 }], Number.NaN),
    /positive number/i,
  );
});

test('Does not mutate the original processes input array or items', () => {
  const original = [
    { id: 'P2', arrivalTime: 2, burstTime: 4 },
    { id: 'P1', arrivalTime: 0, burstTime: 3 },
  ];
  const snapshot = structuredClone(original);

  runRoundRobin(original, 2);

  assert.deepEqual(original, snapshot);
});
