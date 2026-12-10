import {
  roundTime,
  validateProcessesForScheduling,
} from '../utils/schedulingHelpers.js';

/**
 * Shared execution loop for non-preemptive ready-pool schedulers (SJF, Priority).
 * Ties in the primary criterion are broken by arrivalTime, then originalInputOrder.
 */
export function runNonPreemptiveScheduler(
  processes,
  algorithmName,
  compareCandidate,
) {
  const check = validateProcessesForScheduling(processes);
  if (!check.isValid) {
    throw new Error(check.error);
  }

  const pool = processes.map((proc, originalIndex) => ({
    id: proc.id.trim(),
    arrivalTime: roundTime(proc.arrivalTime),
    burstTime: roundTime(proc.burstTime),
    priority:
      typeof proc.priority === 'number' &&
      Number.isInteger(proc.priority) &&
      proc.priority >= 1
        ? proc.priority
        : 1,
    originalIndex,
    completed: false,
  }));

  const timeline = [];
  const processResults = [];
  const totalProcesses = pool.length;
  let completedCount = 0;
  let currentTime = 0;
  let totalBusyTime = 0;
  let totalIdleTime = 0;

  while (completedCount < totalProcesses) {
    const available = pool.filter(
      (proc) => !proc.completed && proc.arrivalTime <= currentTime,
    );

    if (available.length === 0) {
      const nextArrival = Math.min(
        ...pool.filter((p) => !p.completed).map((p) => p.arrivalTime),
      );
      const idleDuration = roundTime(nextArrival - currentTime);
      if (idleDuration > 0) {
        timeline.push({
          type: 'idle',
          processId: 'IDLE',
          startTime: currentTime,
          endTime: nextArrival,
          duration: idleDuration,
          isIdle: true,
        });
        totalIdleTime = roundTime(totalIdleTime + idleDuration);
      }
      currentTime = nextArrival;
      continue;
    }

    available.sort((a, b) => {
      const primary = compareCandidate(a, b);
      if (primary !== 0) {
        return primary;
      }
      if (a.arrivalTime !== b.arrivalTime) {
        return a.arrivalTime - b.arrivalTime;
      }
      return a.originalIndex - b.originalIndex;
    });

    const chosen = available[0];
    chosen.completed = true;
    completedCount += 1;

    const startTime = currentTime;
    const endTime = roundTime(startTime + chosen.burstTime);
    const turnaroundTime = roundTime(endTime - chosen.arrivalTime);
    const waitingTime = roundTime(turnaroundTime - chosen.burstTime);

    timeline.push({
      type: 'process',
      processId: chosen.id,
      startTime,
      endTime,
      duration: chosen.burstTime,
      isIdle: false,
    });

    processResults.push({
      id: chosen.id,
      processId: chosen.id,
      arrivalTime: chosen.arrivalTime,
      burstTime: chosen.burstTime,
      priority: chosen.priority,
      completionTime: endTime,
      turnaroundTime,
      waitingTime,
    });

    totalBusyTime = roundTime(totalBusyTime + chosen.burstTime);
    currentTime = endTime;
  }

  return {
    algorithm: algorithmName,
    timeline,
    processResults,
    totalBusyTime,
    totalIdleTime,
    totalElapsedTime: currentTime,
    summary: {
      totalProcesses,
      totalSimulationTime: currentTime,
      totalBusyTime,
      totalIdleTime,
    },
  };
}
