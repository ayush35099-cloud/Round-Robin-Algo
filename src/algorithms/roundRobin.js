import {
  roundTime,
  validateProcessesForScheduling,
  validateTimeQuantum,
} from '../utils/schedulingHelpers.js';

/**
 * Executes preemptive Round Robin CPU scheduling on a list of processes.
 * Does not mutate the input processes array.
 *
 * @param {Array<{id: string, arrivalTime: number, burstTime: number}>} processes
 * @param {number} timeQuantum
 * @returns {object} Structured scheduling timeline, completion data, and summary
 */
export function runRoundRobin(processes, timeQuantum) {
  const processCheck = validateProcessesForScheduling(processes);
  if (!processCheck.isValid) {
    throw new Error(processCheck.error);
  }

  const quantumCheck = validateTimeQuantum(timeQuantum);
  if (!quantumCheck.isValid) {
    throw new Error(quantumCheck.error);
  }

  const quantum = quantumCheck.value;

  // Preserve original input order for deterministic tie-breaking on simultaneous arrivals
  const sorted = processes
    .map((proc, originalIndex) => ({
      id: proc.id.trim(),
      arrivalTime: roundTime(proc.arrivalTime),
      burstTime: roundTime(proc.burstTime),
      remainingTime: roundTime(proc.burstTime),
      completionTime: null,
      originalIndex,
    }))
    .sort((a, b) => {
      if (a.arrivalTime !== b.arrivalTime) {
        return a.arrivalTime - b.arrivalTime;
      }
      return a.originalIndex - b.originalIndex;
    });

  const totalProcesses = sorted.length;
  const readyQueue = [];
  const timeline = [];
  const segments = [];
  const idleIntervals = [];
  const executionSequence = [];

  let currentTime = 0;
  let nextArrivalIndex = 0;
  let completedCount = 0;
  let totalBusyTime = 0;
  let totalIdleTime = 0;
  let contextSwitches = 0;
  let lastProcessId = null;

  const enqueueArrivalsUpTo = (time) => {
    while (
      nextArrivalIndex < totalProcesses &&
      sorted[nextArrivalIndex].arrivalTime <= time
    ) {
      readyQueue.push(sorted[nextArrivalIndex]);
      nextArrivalIndex += 1;
    }
  };

  enqueueArrivalsUpTo(currentTime);

  while (completedCount < totalProcesses) {
    if (readyQueue.length === 0) {
      const nextArrivalTime = sorted[nextArrivalIndex].arrivalTime;
      const idleDuration = roundTime(nextArrivalTime - currentTime);

      if (idleDuration > 0) {
        const idleSegment = {
          type: 'idle',
          processId: 'IDLE',
          startTime: currentTime,
          endTime: nextArrivalTime,
          duration: idleDuration,
          isIdle: true,
        };
        timeline.push(idleSegment);
        idleIntervals.push({
          startTime: currentTime,
          endTime: nextArrivalTime,
          duration: idleDuration,
        });
        totalIdleTime = roundTime(totalIdleTime + idleDuration);
      }

      currentTime = nextArrivalTime;
      enqueueArrivalsUpTo(currentTime);
      continue;
    }

    const currentProcess = readyQueue.shift();
    const sliceDuration = roundTime(
      Math.min(quantum, currentProcess.remainingTime),
    );
    const startTime = currentTime;
    const endTime = roundTime(startTime + sliceDuration);

    if (lastProcessId !== null && lastProcessId !== currentProcess.id) {
      contextSwitches += 1;
    }
    lastProcessId = currentProcess.id;

    timeline.push({
      type: 'process',
      processId: currentProcess.id,
      startTime,
      endTime,
      duration: sliceDuration,
      isIdle: false,
    });

    segments.push({
      processId: currentProcess.id,
      startTime,
      endTime,
      duration: sliceDuration,
    });

    executionSequence.push(currentProcess.id);
    totalBusyTime = roundTime(totalBusyTime + sliceDuration);

    currentTime = endTime;
    currentProcess.remainingTime = roundTime(
      currentProcess.remainingTime - sliceDuration,
    );

    // Newly arrived processes (including exact boundary arrivals) enter before requeuing
    enqueueArrivalsUpTo(currentTime);

    if (currentProcess.remainingTime > 0) {
      readyQueue.push(currentProcess);
    } else {
      currentProcess.completionTime = currentTime;
      completedCount += 1;
    }
  }

  const completionTimes = {};
  const remainingBurstTimes = {};
  const processResults = sorted.map((proc) => {
    const turnaroundTime = roundTime(proc.completionTime - proc.arrivalTime);
    const waitingTime = roundTime(turnaroundTime - proc.burstTime);
    completionTimes[proc.id] = proc.completionTime;
    remainingBurstTimes[proc.id] = proc.remainingTime;

    return {
      id: proc.id,
      arrivalTime: proc.arrivalTime,
      burstTime: proc.burstTime,
      completionTime: proc.completionTime,
      turnaroundTime,
      waitingTime,
    };
  });

  return {
    timeline,
    segments,
    idleIntervals,
    executionSequence,
    completionTimes,
    remainingBurstTimes,
    processResults,
    summary: {
      totalProcesses,
      timeQuantum: quantum,
      totalSimulationTime: currentTime,
      totalBusyTime,
      totalIdleTime,
      contextSwitches,
    },
  };
}
