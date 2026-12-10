import assert from 'node:assert/strict';
import test from 'node:test';
import { runRoundRobin } from '../src/algorithms/roundRobin.js';
import {
  calculatePerformanceMetrics,
  formatMetricValue,
} from '../src/utils/performanceMetrics.js';

test('Test Case 1: P1(0,5), P2(1,3), P3(2,1) with Q=2', () => {
  const result = runRoundRobin(
    [
      { id: 'P1', arrivalTime: 0, burstTime: 5 },
      { id: 'P2', arrivalTime: 1, burstTime: 3 },
      { id: 'P3', arrivalTime: 2, burstTime: 1 },
    ],
    2,
  );

  const metrics = calculatePerformanceMetrics(result);
  assert.ok(metrics);

  const byId = Object.fromEntries(
    metrics.processMetrics.map((m) => [m.id, m]),
  );

  assert.deepEqual(
    { ct: byId.P1.completionTime, tat: byId.P1.turnaroundTime, wt: byId.P1.waitingTime },
    { ct: 9, tat: 9, wt: 4 },
  );
  assert.deepEqual(
    { ct: byId.P2.completionTime, tat: byId.P2.turnaroundTime, wt: byId.P2.waitingTime },
    { ct: 8, tat: 7, wt: 4 },
  );
  assert.deepEqual(
    { ct: byId.P3.completionTime, tat: byId.P3.turnaroundTime, wt: byId.P3.waitingTime },
    { ct: 5, tat: 3, wt: 2 },
  );

  assert.equal(formatMetricValue(metrics.averageTurnaroundTime, 2), '6.33');
  assert.equal(formatMetricValue(metrics.averageWaitingTime, 2), '3.33');
  assert.equal(metrics.cpuBusyTime, 9);
  assert.equal(metrics.cpuIdleTime, 0);
  assert.equal(metrics.totalElapsedTime, 9);
  assert.equal(formatMetricValue(metrics.cpuUtilization, 2), '100');
  assert.equal(formatMetricValue(metrics.throughput, 4), '0.3333');
});

test('Test Case 2: P1(3,4), P2(5,2) with Q=2 and initial CPU idle', () => {
  const result = runRoundRobin(
    [
      { id: 'P1', arrivalTime: 3, burstTime: 4 },
      { id: 'P2', arrivalTime: 5, burstTime: 2 },
    ],
    2,
  );

  const metrics = calculatePerformanceMetrics(result);
  assert.ok(metrics);

  const byId = Object.fromEntries(
    metrics.processMetrics.map((m) => [m.id, m]),
  );

  assert.deepEqual(
    { ct: byId.P1.completionTime, tat: byId.P1.turnaroundTime, wt: byId.P1.waitingTime },
    { ct: 9, tat: 6, wt: 2 },
  );
  assert.deepEqual(
    { ct: byId.P2.completionTime, tat: byId.P2.turnaroundTime, wt: byId.P2.waitingTime },
    { ct: 7, tat: 2, wt: 0 },
  );

  assert.equal(formatMetricValue(metrics.averageTurnaroundTime, 2), '4');
  assert.equal(formatMetricValue(metrics.averageWaitingTime, 2), '1');
  assert.equal(metrics.cpuBusyTime, 6);
  assert.equal(metrics.cpuIdleTime, 3);
  assert.equal(metrics.totalElapsedTime, 9);
  assert.equal(formatMetricValue(metrics.cpuUtilization, 2), '66.67');
  assert.equal(formatMetricValue(metrics.throughput, 4), '0.2222');
});

test('Handles single process, multiple idle intervals, and fractional times', () => {
  const single = calculatePerformanceMetrics(
    runRoundRobin([{ id: 'P1', arrivalTime: 0, burstTime: 4 }], 2),
  );
  assert.equal(single.averageTurnaroundTime, 4);
  assert.equal(single.averageWaitingTime, 0);
  assert.equal(single.cpuUtilization, 100);
  assert.equal(single.throughput, 0.25);

  const multiIdle = calculatePerformanceMetrics(
    runRoundRobin(
      [
        { id: 'P1', arrivalTime: 2, burstTime: 2 },
        { id: 'P2', arrivalTime: 8, burstTime: 2 },
      ],
      2,
    ),
  );
  assert.equal(multiIdle.cpuBusyTime, 4);
  assert.equal(multiIdle.cpuIdleTime, 6);
  assert.equal(multiIdle.totalElapsedTime, 10);
  assert.equal(multiIdle.cpuUtilization, 40);
  assert.equal(multiIdle.throughput, 0.2);

  const fractional = calculatePerformanceMetrics(
    runRoundRobin(
      [
        { id: 'P1', arrivalTime: 0.5, burstTime: 1.5 },
        { id: 'P2', arrivalTime: 1, burstTime: 0.5 },
      ],
      0.5,
    ),
  );
  assert.equal(fractional.totalElapsedTime, 2.5);
  assert.equal(fractional.cpuBusyTime, 2);
  assert.equal(fractional.cpuIdleTime, 0.5);
  assert.equal(fractional.cpuUtilization, 80);
});

test('Handles missing, empty, or zero-elapsed-time results safely without NaN/Infinity', () => {
  assert.equal(calculatePerformanceMetrics(null), null);
  assert.equal(calculatePerformanceMetrics({}), null);
  assert.equal(
    calculatePerformanceMetrics({ processResults: [], timeline: [] }),
    null,
  );

  const zeroElapsed = calculatePerformanceMetrics({
    processResults: [
      { id: 'P1', arrivalTime: 0, burstTime: 0, completionTime: 0 },
    ],
    timeline: [{ processId: 'P1', startTime: 0, endTime: 0, duration: 0, isIdle: false }],
  });
  assert.ok(zeroElapsed);
  assert.equal(zeroElapsed.cpuUtilization, 0);
  assert.equal(zeroElapsed.throughput, 0);
  assert.equal(Number.isNaN(zeroElapsed.cpuUtilization), false);
  assert.equal(Number.isFinite(zeroElapsed.throughput), true);
});
