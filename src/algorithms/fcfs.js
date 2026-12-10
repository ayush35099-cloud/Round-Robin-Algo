import {
  roundTime,
  validateProcessesForScheduling,
} from '../utils/schedulingHelpers.js';

/**
 * Executes First-Come, First-Served (FCFS) non-preemptive CPU scheduling.
 * Does not mutate the input processes array.
 */
export function runFCFS(processes) {
  const check = validateProcessesForScheduling(processes);
  if (!check.isValid) {
    throw new Error(check.error);
  }

  const sorted = processes
    .map((proc, originalIndex) => ({
      id: proc.id.trim(),
      arrivalTime: roundTime(proc.arrivalTime),
      burstTime: roundTime(proc.burstTime),
      priority:
        typeof proc.priority === 'number' &&
        Number.isFinite(proc.priority) &&
        proc.priority >= 1
          ? proc.priority
          : 1,
      originalIndex,
    }))
    .sort((a, b) => {
      if (a.arrivalTime !== b.arrivalTime) {
        return a.arrivalTime - b.arrivalTime;
      }
      return a.originalIndex - b.originalIndex;
    });

  const timeline = [];
  const processResults = [];
  let currentTime = 0;
  let totalBusyTime = 0;
  let totalIdleTime = 0;

  for (const proc of sorted) {
    if (currentTime < proc.arrivalTime) {
      const idleDuration = roundTime(proc.arrivalTime - currentTime);
      timeline.push({
        type: 'idle',
        processId: 'IDLE',
        startTime: currentTime,
        endTime: proc.arrivalTime,
        duration: idleDuration,
        isIdle: true,
      });
      totalIdleTime = roundTime(totalIdleTime + idleDuration);
      currentTime = proc.arrivalTime;
    }

    const startTime = currentTime;
    const endTime = roundTime(startTime + proc.burstTime);
    const turnaroundTime = roundTime(endTime - proc.arrivalTime);
    const waitingTime = roundTime(turnaroundTime - proc.burstTime);

    timeline.push({
      type: 'process',
      processId: proc.id,
      startTime,
      endTime,
      duration: proc.burstTime,
      isIdle: false,
    });

    processResults.push({
      id: proc.id,
      processId: proc.id,
      arrivalTime: proc.arrivalTime,
      burstTime: proc.burstTime,
      priority: proc.priority,
      completionTime: endTime,
      turnaroundTime,
      waitingTime,
    });

    totalBusyTime = roundTime(totalBusyTime + proc.burstTime);
    currentTime = endTime;
  }

  return {
    algorithm: 'FCFS',
    timeline,
    processResults,
    totalBusyTime,
    totalIdleTime,
    totalElapsedTime: currentTime,
    summary: {
      totalProcesses: sorted.length,
      totalSimulationTime: currentTime,
      totalBusyTime,
      totalIdleTime,
    },
  };
}
