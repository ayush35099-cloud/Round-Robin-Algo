export const PROCESS_STORAGE_KEY = 'rr-scheduler-processes';

function isValidStoredProcess(item) {
  if (!item || typeof item !== 'object') {
    return false;
  }

  const hasValidId = typeof item.id === 'string' && item.id.trim().length > 0;
  const hasValidArrival =
    typeof item.arrivalTime === 'number' &&
    Number.isFinite(item.arrivalTime) &&
    item.arrivalTime >= 0;
  const hasValidBurst =
    typeof item.burstTime === 'number' &&
    Number.isFinite(item.burstTime) &&
    item.burstTime > 0;

  return hasValidId && hasValidArrival && hasValidBurst;
}

/**
 * Loads processes from localStorage safely, ignoring missing or malformed JSON.
 * Existing stored processes without a priority default to 1.
 */
export function loadProcesses() {
  try {
    const raw = window.localStorage.getItem(PROCESS_STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const seenIds = new Set();
    const valid = [];

    for (const item of parsed) {
      if (!isValidStoredProcess(item)) {
        continue;
      }
      const trimmedId = item.id.trim();
      const normalizedKey = trimmedId.toLowerCase();
      if (seenIds.has(normalizedKey)) {
        continue;
      }
      seenIds.add(normalizedKey);

      const priority =
        typeof item.priority === 'number' &&
        Number.isInteger(item.priority) &&
        item.priority >= 1
          ? Number(item.priority)
          : 1;

      valid.push({
        id: trimmedId,
        arrivalTime: Number(item.arrivalTime),
        burstTime: Number(item.burstTime),
        priority,
      });
    }

    return valid;
  } catch {
    return [];
  }
}

/**
 * Persists the process list to localStorage.
 */
export function saveProcesses(processes) {
  try {
    window.localStorage.setItem(PROCESS_STORAGE_KEY, JSON.stringify(processes));
  } catch {
    // Ignore storage quota or access errors
  }
}

/**
 * Removes saved processes from localStorage.
 */
export function clearStoredProcesses() {
  try {
    window.localStorage.removeItem(PROCESS_STORAGE_KEY);
  } catch {
    // Ignore storage access errors
  }
}
