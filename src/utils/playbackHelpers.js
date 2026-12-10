import { roundTime } from './schedulingHelpers.js';

export const BASE_MS_PER_UNIT = 500;
export const PLAYBACK_SPEEDS = [0.5, 1, 2, 4];

/**
 * Calculates timeout duration in ms for a given segment duration and playback speed.
 * Base timing: 1 simulation unit = 500ms at 1x speed.
 */
export function getSegmentDelayMs(duration, speed = 1) {
  const safeDuration =
    typeof duration === 'number' && Number.isFinite(duration) && duration > 0
      ? duration
      : 1;
  const safeSpeed =
    typeof speed === 'number' && Number.isFinite(speed) && speed > 0
      ? speed
      : 1;

  return Math.max(80, Math.round((safeDuration * BASE_MS_PER_UNIT) / safeSpeed));
}

/**
 * Formats simulation time as MM:SS, preserving meaningful fractional values.
 */
export function formatSimulationTime(value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return '00:00';
  }

  const rounded = roundTime(value);
  const wholeSeconds = Math.floor(rounded);
  const mins = Math.floor(wholeSeconds / 60);
  const secs = wholeSeconds % 60;
  const frac = roundTime(rounded - wholeSeconds);

  const minsStr = String(mins).padStart(2, '0');
  const secsStr = String(secs).padStart(2, '0');

  if (frac > 0) {
    const fracStr = String(frac).slice(1);
    return `${minsStr}:${secsStr}${fracStr}`;
  }

  return `${minsStr}:${secsStr}`;
}

/**
 * Derives per-process state (NOT ARRIVED, READY, RUNNING, COMPLETED) at the current
 * playback segment index.
 *
 * Boundary convention:
 * - At initial state (index === -1, t = 0): arrivalTime <= 0 => READY, else NOT ARRIVED.
 * - During segment i (startTime..endTime):
 *   - If playbackStatus === 'Completed': all processes are COMPLETED.
 *   - If segment i is non-idle and matches process.id => RUNNING.
 *   - If process.completionTime <= segment.startTime => COMPLETED.
 *   - If process.arrivalTime < segment.endTime => READY (so processes arriving at the
 *     exact end of an idle/execution slice become READY on the next slice, not during idle).
 *   - Otherwise => NOT ARRIVED.
 */
export function deriveProcessStates(
  processResults = [],
  timeline = [],
  currentSegmentIndex = -1,
  playbackStatus = 'Ready',
) {
  if (!Array.isArray(processResults) || processResults.length === 0) {
    return [];
  }

  if (playbackStatus === 'Completed') {
    return processResults.map((proc) => ({
      ...proc,
      state: 'COMPLETED',
    }));
  }

  if (
    currentSegmentIndex < 0 ||
    !Array.isArray(timeline) ||
    !timeline[currentSegmentIndex]
  ) {
    return processResults.map((proc) => ({
      ...proc,
      state: proc.arrivalTime <= 0 ? 'READY' : 'NOT ARRIVED',
    }));
  }

  const activeSegment = timeline[currentSegmentIndex];

  return processResults.map((proc) => {
    if (!activeSegment.isIdle && proc.id === activeSegment.processId) {
      return { ...proc, state: 'RUNNING' };
    }

    if (proc.completionTime <= activeSegment.startTime) {
      return { ...proc, state: 'COMPLETED' };
    }

    if (proc.arrivalTime < activeSegment.endTime) {
      return { ...proc, state: 'READY' };
    }

    return { ...proc, state: 'NOT ARRIVED' };
  });
}
