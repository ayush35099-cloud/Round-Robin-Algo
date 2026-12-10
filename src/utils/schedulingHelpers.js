const PRECISION = 1e9;

/**
 * Normalizes floating-point arithmetic results to avoid IEEE-754 drift
 * while preserving precision for large numbers.
 */
export function roundTime(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return 0;
  }
  if (Math.abs(value) >= 1e6) {
    return value;
  }
  return Math.round((value + Number.EPSILON) * PRECISION) / PRECISION;
}

/**
 * Validates time quantum input (must be a finite positive number > 0).
 */
export function validateTimeQuantum(rawValue) {
  const trimmed = String(rawValue ?? '').trim();
  if (trimmed === '') {
    return {
      isValid: false,
      value: null,
      error: 'Time Quantum is required.',
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return {
      isValid: false,
      value: null,
      error: 'Time Quantum must be a positive number greater than 0.',
    };
  }

  return {
    isValid: true,
    value: roundTime(parsed),
    error: null,
  };
}

/**
 * Validates the process list before running the scheduling engine.
 */
export function validateProcessesForScheduling(processes) {
  if (!Array.isArray(processes) || processes.length === 0) {
    return {
      isValid: false,
      error: 'Add at least one process in Process Manager before running.',
    };
  }

  const seenIds = new Set();
  for (const proc of processes) {
    if (!proc || typeof proc.id !== 'string' || proc.id.trim() === '') {
      return {
        isValid: false,
        error: 'Every process must have a valid Process ID.',
      };
    }

    const key = proc.id.trim().toLowerCase();
    if (seenIds.has(key)) {
      return {
        isValid: false,
        error: `Duplicate Process ID "${proc.id.trim()}" detected.`,
      };
    }
    seenIds.add(key);

    if (
      typeof proc.arrivalTime !== 'number' ||
      !Number.isFinite(proc.arrivalTime) ||
      proc.arrivalTime < 0
    ) {
      return {
        isValid: false,
        error: `Process "${proc.id}" has an invalid Arrival Time.`,
      };
    }

    if (
      typeof proc.burstTime !== 'number' ||
      !Number.isFinite(proc.burstTime) ||
      proc.burstTime <= 0
    ) {
      return {
        isValid: false,
        error: `Process "${proc.id}" has an invalid Burst Time.`,
      };
    }
  }

  return { isValid: true, error: null };
}
