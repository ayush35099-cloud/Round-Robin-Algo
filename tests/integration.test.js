import assert from 'node:assert/strict';
import test from 'node:test';
import { runFCFS } from '../src/algorithms/fcfs.js';
import { runPriority } from '../src/algorithms/priority.js';
import { runRoundRobin } from '../src/algorithms/roundRobin.js';
import { runSJF } from '../src/algorithms/sjf.js';
import { runAlgorithmComparison } from '../src/utils/algorithmComparison.js';
import { calculatePerformanceMetrics } from '../src/utils/performanceMetrics.js';
import { deriveProcessStates } from '../src/utils/playbackHelpers.js';

function assertTimelineInvariants(timeline, totalElapsedTime, expectedBusy) {
  assert.ok(Array.isArray(timeline) && timeline.length > 0);
  let cursor = 0;
  let busy = 0;
  let idle = 0;

  for (const seg of timeline) {
    assert.ok(seg.duration > 0, `Segment duration must be > 0: ${seg.duration}`);
    assert.equal(seg.startTime, cursor, 'Segments must be contiguous without gaps/overlaps');
    assert.equal(
      Number((seg.endTime - seg.startTime).toFixed(9)),
      seg.duration,
      'endTime - startTime must equal duration',
    );
    cursor = seg.endTime;
    if (seg.isIdle) {
      idle = Number((idle + seg.duration).toFixed(9));
    } else {
      busy = Number((busy + seg.duration).toFixed(9));
    }
  }

  assert.equal(cursor, totalElapsedTime);
  assert.equal(busy, expectedBusy);
  assert.equal(Number((busy + idle).toFixed(9)), totalElapsedTime);
}

test('All 4 algorithms satisfy timeline invariants and handle large process count (50 processes)', () => {
  const processes = Array.from({ length: 50 }, (_, i) => ({
    id: `P${i + 1}`,
    arrivalTime: i % 5,
    burstTime: (i % 7) + 1,
    priority: (i % 4) + 1,
  }));

  const expectedTotalBurst = processes.reduce((sum, p) => sum + p.burstTime, 0);

  const fcfs = runFCFS(processes);
  const sjf = runSJF(processes);
  const prio = runPriority(processes);
  const rr = runRoundRobin(processes, 3);

  assertTimelineInvariants(fcfs.timeline, fcfs.totalElapsedTime, expectedTotalBurst);
  assertTimelineInvariants(sjf.timeline, sjf.totalElapsedTime, expectedTotalBurst);
  assertTimelineInvariants(prio.timeline, prio.totalElapsedTime, expectedTotalBurst);
  assertTimelineInvariants(
    rr.timeline,
    rr.summary.totalSimulationTime,
    expectedTotalBurst,
  );
});

test('End-to-end integration: Round Robin -> Performance Metrics -> Playback -> Comparison', () => {
  const processes = [
    { id: 'P1', arrivalTime: 0, burstTime: 5, priority: 2 },
    { id: 'P2', arrivalTime: 1, burstTime: 3, priority: 1 },
    { id: 'P3', arrivalTime: 2, burstTime: 1, priority: 3 },
  ];

  // 1. Scheduler
  const sim = runRoundRobin(processes, 2);
  assert.equal(sim.summary.totalSimulationTime, 9);

  // 2. Performance Analysis
  const metrics = calculatePerformanceMetrics(sim);
  assert.ok(metrics);
  assert.equal(metrics.totalProcesses, 3);
  assert.equal(metrics.cpuUtilization, 100);

  // 3. Playback state progression
  const statesAtStart = deriveProcessStates(
    sim.processResults,
    sim.timeline,
    -1,
    'Ready',
  );
  assert.equal(statesAtStart[0].state, 'READY');

  const statesAtEnd = deriveProcessStates(
    sim.processResults,
    sim.timeline,
    sim.timeline.length - 1,
    'Completed',
  );
  assert.ok(statesAtEnd.every((p) => p.state === 'COMPLETED'));

  // 4. Algorithm Comparison
  const comparison = runAlgorithmComparison(processes, 2);
  assert.equal(comparison.entries.length, 4);
  assert.equal(comparison.insights.length, 4);
});
