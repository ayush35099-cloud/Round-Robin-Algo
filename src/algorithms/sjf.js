import { runNonPreemptiveScheduler } from './nonPreemptiveBase.js';

/**
 * Executes Non-Preemptive Shortest Job First (SJF) CPU scheduling.
 * Ties in burst time are broken by arrival time, then original input order.
 * Does not mutate the input processes array.
 */
export function runSJF(processes) {
  return runNonPreemptiveScheduler(
    processes,
    'SJF',
    (a, b) => a.burstTime - b.burstTime,
  );
}
