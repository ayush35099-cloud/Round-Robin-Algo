import { runNonPreemptiveScheduler } from './nonPreemptiveBase.js';

/**
 * Executes Non-Preemptive Priority CPU scheduling.
 * Convention: smaller priority number = higher priority (default = 1).
 * Ties in priority are broken by arrival time, then original input order.
 * Does not mutate the input processes array.
 */
export function runPriority(processes) {
  return runNonPreemptiveScheduler(
    processes,
    'Priority',
    (a, b) => a.priority - b.priority,
  );
}
