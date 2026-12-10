import assert from 'node:assert/strict';
import test from 'node:test';
import { runRoundRobin } from '../src/algorithms/roundRobin.js';
import {
  BASE_MS_PER_UNIT,
  deriveProcessStates,
  formatSimulationTime,
  getSegmentDelayMs,
} from '../src/utils/playbackHelpers.js';

test('getSegmentDelayMs scales linearly with segment duration and inversely with speed', () => {
  assert.equal(getSegmentDelayMs(1, 1), BASE_MS_PER_UNIT);
  assert.equal(getSegmentDelayMs(2, 1), BASE_MS_PER_UNIT * 2);
  assert.equal(getSegmentDelayMs(2, 0.5), BASE_MS_PER_UNIT * 4);
  assert.equal(getSegmentDelayMs(2, 2), BASE_MS_PER_UNIT);
  assert.equal(getSegmentDelayMs(2, 4), BASE_MS_PER_UNIT / 2);
});

test('formatSimulationTime formats integer and fractional timestamps cleanly', () => {
  assert.equal(formatSimulationTime(0), '00:00');
  assert.equal(formatSimulationTime(4), '00:04');
  assert.equal(formatSimulationTime(65), '01:05');
  assert.equal(formatSimulationTime(1.5), '00:01.5');
  assert.equal(formatSimulationTime(0.25), '00:00.25');
  assert.equal(formatSimulationTime(-3), '00:00');
});

test('deriveProcessStates tracks NOT ARRIVED, READY, RUNNING, COMPLETED for Test Case 1', () => {
  const sim = runRoundRobin(
    [
      { id: 'P1', arrivalTime: 0, burstTime: 5 },
      { id: 'P2', arrivalTime: 1, burstTime: 3 },
      { id: 'P3', arrivalTime: 2, burstTime: 1 },
    ],
    2,
  );

  const stateMap = (idx, status = 'Playing') =>
    Object.fromEntries(
      deriveProcessStates(sim.processResults, sim.timeline, idx, status).map(
        (p) => [p.id, p.state],
      ),
    );

  // Initial state (t=0): P1 arrived at 0, P2 & P3 not arrived yet
  assert.deepEqual(stateMap(-1, 'Ready'), {
    P1: 'READY',
    P2: 'NOT ARRIVED',
    P3: 'NOT ARRIVED',
  });

  // Segment 0: P1 (0-2)
  assert.deepEqual(stateMap(0), {
    P1: 'RUNNING',
    P2: 'READY',
    P3: 'NOT ARRIVED',
  });

  // Segment 1: P2 (2-4)
  assert.deepEqual(stateMap(1), {
    P1: 'READY',
    P2: 'RUNNING',
    P3: 'READY',
  });

  // Segment 2: P3 (4-5)
  assert.deepEqual(stateMap(2), {
    P1: 'READY',
    P2: 'READY',
    P3: 'RUNNING',
  });

  // Segment 3: P1 (5-7) -> P3 completed at 5
  assert.deepEqual(stateMap(3), {
    P1: 'RUNNING',
    P2: 'READY',
    P3: 'COMPLETED',
  });

  // Completed
  assert.deepEqual(stateMap(5, 'Completed'), {
    P1: 'COMPLETED',
    P2: 'COMPLETED',
    P3: 'COMPLETED',
  });
});

test('deriveProcessStates handles CPU IDLE intervals without marking processes RUNNING or unarrived READY', () => {
  const sim = runRoundRobin(
    [
      { id: 'P1', arrivalTime: 3, burstTime: 4 },
      { id: 'P2', arrivalTime: 5, burstTime: 2 },
    ],
    2,
  );

  // Segment 0 is CPU IDLE (0-3)
  const duringIdle = Object.fromEntries(
    deriveProcessStates(sim.processResults, sim.timeline, 0, 'Playing').map(
      (p) => [p.id, p.state],
    ),
  );
  assert.deepEqual(duringIdle, {
    P1: 'NOT ARRIVED',
    P2: 'NOT ARRIVED',
  });

  // Segment 1 is P1 (3-5)
  const duringP1 = Object.fromEntries(
    deriveProcessStates(sim.processResults, sim.timeline, 1, 'Playing').map(
      (p) => [p.id, p.state],
    ),
  );
  assert.deepEqual(duringP1, {
    P1: 'RUNNING',
    P2: 'NOT ARRIVED',
  });
});

test('Playback timer controller advances segments proportionally, supports pause/resume/speed/step/reset, and cleans up timers', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });

  const sim = runRoundRobin(
    [
      { id: 'P1', arrivalTime: 0, burstTime: 3 },
      { id: 'P2', arrivalTime: 0, burstTime: 1 },
    ],
    2,
  );
  // Timeline: P1 (0-2, dur=2 -> 1000ms@1x), P2 (2-3, dur=1 -> 500ms@1x), P1 (3-4, dur=1 -> 500ms@1x)

  let index = -1;
  let status = 'Ready';
  let speed = 1;
  let activeTimer = null;
  let activeTimersCount = 0;

  const clearScheduled = () => {
    if (activeTimer !== null) {
      clearTimeout(activeTimer);
      activeTimer = null;
      activeTimersCount -= 1;
    }
  };

  const scheduleNext = () => {
    clearScheduled();
    if (status !== 'Playing' || index < 0 || index >= sim.timeline.length) {
      return;
    }
    const delay = getSegmentDelayMs(sim.timeline[index].duration, speed);
    activeTimersCount += 1;
    activeTimer = setTimeout(() => {
      activeTimer = null;
      activeTimersCount -= 1;
      if (index < sim.timeline.length - 1) {
        index += 1;
        scheduleNext();
      } else {
        status = 'Completed';
      }
    }, delay);
  };

  // Play from start
  index = 0;
  status = 'Playing';
  scheduleNext();
  assert.equal(activeTimersCount, 1);

  // Halfway through 1000ms segment 0 -> still on segment 0
  t.mock.timers.tick(500);
  assert.equal(index, 0);

  // Finish segment 0 -> advances to segment 1 (500ms)
  t.mock.timers.tick(500);
  assert.equal(index, 1);
  assert.equal(activeTimersCount, 1);

  // Pause on segment 1
  status = 'Paused';
  clearScheduled();
  assert.equal(activeTimersCount, 0);
  t.mock.timers.tick(2000);
  assert.equal(index, 1);

  // Change speed to 2x and Resume without resetting index
  speed = 2;
  status = 'Playing';
  scheduleNext();
  assert.equal(activeTimersCount, 1);

  // Segment 1 is dur=1 -> 250ms at 2x
  t.mock.timers.tick(250);
  assert.equal(index, 2);

  // Segment 2 is dur=1 -> 250ms at 2x -> Completed
  t.mock.timers.tick(250);
  assert.equal(status, 'Completed');
  assert.equal(activeTimersCount, 0);

  // Step Backward from end, then Reset
  index -= 1;
  status = 'Paused';
  assert.equal(index, 1);

  index = -1;
  status = 'Ready';
  clearScheduled();
  assert.equal(index, -1);
  assert.equal(activeTimersCount, 0);
});

test('Empty timeline produces empty process states safely', () => {
  assert.deepEqual(deriveProcessStates([], [], -1, 'Ready'), []);
  assert.deepEqual(deriveProcessStates(null, null, 0, 'Playing'), []);
});
