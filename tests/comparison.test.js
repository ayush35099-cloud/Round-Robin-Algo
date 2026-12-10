import assert from 'node:assert/strict';
import test from 'node:test';
import { runFCFS } from '../src/algorithms/fcfs.js';
import { runPriority } from '../src/algorithms/priority.js';
import { runSJF } from '../src/algorithms/sjf.js';
import {
  findBestAlgorithms,
  runAlgorithmComparison,
} from '../src/utils/algorithmComparison.js';

test('FCFS executes in arrival order, handles out-of-order input, idle gaps, and fractional times', () => {
  const ordered = runFCFS([
    { id: 'P1', arrivalTime: 0, burstTime: 5 },
    { id: 'P2', arrivalTime: 1, burstTime: 3 },
    { id: 'P3', arrivalTime: 2, burstTime: 1 },
  ]);
  assert.deepEqual(
    ordered.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['P1', 0, 5],
      ['P2', 5, 8],
      ['P3', 8, 9],
    ],
  );

  // Out-of-order input + equal arrivals + initial idle
  const outOfOrder = runFCFS([
    { id: 'P2', arrivalTime: 2, burstTime: 2 },
    { id: 'P1', arrivalTime: 2, burstTime: 3 },
    { id: 'P0', arrivalTime: 0.5, burstTime: 1.5 },
  ]);
  assert.deepEqual(
    outOfOrder.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['IDLE', 0, 0.5],
      ['P0', 0.5, 2],
      ['P2', 2, 4],
      ['P1', 4, 7],
    ],
  );
  assert.equal(outOfOrder.totalIdleTime, 0.5);
  assert.equal(outOfOrder.totalBusyTime, 6.5);
});

test('SJF selects shortest available burst non-preemptively and breaks ties by arrival then input order', () => {
  // P1 arrives at 0 (burst 7) and runs non-preemptively even though P2 (burst 2) arrives at 1
  const sjf = runSJF([
    { id: 'P1', arrivalTime: 0, burstTime: 7 },
    { id: 'P2', arrivalTime: 1, burstTime: 2 },
    { id: 'P3', arrivalTime: 2, burstTime: 2 },
    { id: 'P4', arrivalTime: 2, burstTime: 4 },
  ]);
  assert.deepEqual(
    sjf.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['P1', 0, 7],
      ['P2', 7, 9],
      ['P3', 9, 11],
      ['P4', 11, 15],
    ],
  );

  // Idle gap before first arrival
  const idleSjf = runSJF([
    { id: 'P1', arrivalTime: 3, burstTime: 4 },
    { id: 'P2', arrivalTime: 3, burstTime: 2 },
  ]);
  assert.deepEqual(
    idleSjf.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['IDLE', 0, 3],
      ['P2', 3, 5],
      ['P1', 5, 9],
    ],
  );
});

test('Priority scheduling selects smallest priority number non-preemptively and defaults missing priority to 1', () => {
  // P1 arrives at 0 (priority 3) -> runs non-preemptively to 4 even though P2 (priority 1) arrives at 1
  const prio = runPriority([
    { id: 'P1', arrivalTime: 0, burstTime: 4, priority: 3 },
    { id: 'P2', arrivalTime: 1, burstTime: 2, priority: 1 },
    { id: 'P3', arrivalTime: 1, burstTime: 3, priority: 2 },
    { id: 'P4', arrivalTime: 2, burstTime: 1, priority: 1 },
  ]);
  assert.deepEqual(
    prio.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['P1', 0, 4],
      ['P2', 4, 6], // P2 & P4 both priority 1; P2 arrived at 1 < 2
      ['P4', 6, 7],
      ['P3', 7, 10],
    ],
  );

  // Missing priority defaults to 1, and idle interval is recorded
  const defaultPrio = runPriority([
    { id: 'P1', arrivalTime: 2, burstTime: 3, priority: 2 },
    { id: 'P2', arrivalTime: 2, burstTime: 2 },
  ]);
  assert.deepEqual(
    defaultPrio.timeline.map((s) => [s.processId, s.startTime, s.endTime]),
    [
      ['IDLE', 0, 2],
      ['P2', 2, 4],
      ['P1', 4, 7],
    ],
  );
});

test('runAlgorithmComparison runs all 4 algorithms on an immutable snapshot and detects ties', () => {
  const input = [
    { id: 'P1', arrivalTime: 0, burstTime: 4, priority: 2 },
    { id: 'P2', arrivalTime: 1, burstTime: 2, priority: 1 },
    { id: 'P3', arrivalTime: 2, burstTime: 2, priority: 3 },
  ];
  const snapshotCopy = structuredClone(input);

  const comparison = runAlgorithmComparison(input, 2);

  assert.deepEqual(input, snapshotCopy);
  assert.equal(comparison.entries.length, 4);
  assert.deepEqual(
    comparison.entries.map((e) => e.algorithm),
    ['FCFS', 'SJF', 'Priority', 'Round Robin'],
  );

  // All 4 have 100% CPU utilization and 3/8 = 0.375 throughput -> 4-way tie
  assert.equal(comparison.bestByMetric.cpuUtilization.isTie, true);
  assert.equal(comparison.bestByMetric.cpuUtilization.winners.length, 4);
  assert.equal(comparison.bestByMetric.throughput.isTie, true);
  assert.equal(comparison.bestByMetric.throughput.winners.length, 4);
});

test('findBestAlgorithms identifies single winners and ties accurately', () => {
  const entries = [
    { algorithm: 'FCFS', metrics: { averageWaitingTime: 5 } },
    { algorithm: 'SJF', metrics: { averageWaitingTime: 2.5 } },
    { algorithm: 'Priority', metrics: { averageWaitingTime: 2.5 } },
    { algorithm: 'Round Robin', metrics: { averageWaitingTime: 3.5 } },
  ];

  const best = findBestAlgorithms(entries, 'averageWaitingTime', 'min');
  assert.equal(best.isTie, true);
  assert.deepEqual(best.winners, ['SJF', 'Priority']);
  assert.equal(best.bestValue, 2.5);
});

test('runAlgorithmComparison rejects empty process list and invalid time quantum', () => {
  assert.throws(() => runAlgorithmComparison([], 2), /at least one process/i);
  assert.throws(
    () =>
      runAlgorithmComparison(
        [{ id: 'P1', arrivalTime: 0, burstTime: 4, priority: 1 }],
        0,
      ),
    /positive number/i,
  );
});
