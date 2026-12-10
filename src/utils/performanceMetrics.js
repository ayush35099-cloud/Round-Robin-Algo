import { roundTime } from './schedulingHelpers.js';

/**
 * Calculates per-process and aggregate CPU performance metrics from a
 * Round Robin simulation result. Returns null if the result is missing or invalid.
 */
export function calculatePerformanceMetrics(simulationResult) {
  if (
    !simulationResult ||
    !Array.isArray(simulationResult.processResults) ||
    simulationResult.processResults.length === 0 ||
    !Array.isArray(simulationResult.timeline) ||
    simulationResult.timeline.length === 0
  ) {
    return null;
  }

  const processMetrics = [];
  let sumTurnaround = 0;
  let sumWaiting = 0;

  for (const proc of simulationResult.processResults) {
    if (
      !proc ||
      typeof proc.arrivalTime !== 'number' ||
      typeof proc.burstTime !== 'number' ||
      typeof proc.completionTime !== 'number'
    ) {
      return null;
    }

    const completionTime = roundTime(proc.completionTime);
    const turnaroundTime = roundTime(completionTime - proc.arrivalTime);
    const waitingTime = roundTime(turnaroundTime - proc.burstTime);

    sumTurnaround = roundTime(sumTurnaround + turnaroundTime);
    sumWaiting = roundTime(sumWaiting + waitingTime);

    processMetrics.push({
      id: proc.id,
      arrivalTime: roundTime(proc.arrivalTime),
      burstTime: roundTime(proc.burstTime),
      completionTime,
      turnaroundTime,
      waitingTime,
    });
  }

  const totalProcesses = processMetrics.length;
  const averageTurnaroundTime =
    totalProcesses > 0 ? sumTurnaround / totalProcesses : 0;
  const averageWaitingTime =
    totalProcesses > 0 ? sumWaiting / totalProcesses : 0;

  let cpuBusyTime = 0;
  let cpuIdleTime = 0;

  for (const segment of simulationResult.timeline) {
    if (!segment || typeof segment.duration !== 'number' || segment.duration < 0) {
      continue;
    }
    if (segment.isIdle) {
      cpuIdleTime = roundTime(cpuIdleTime + segment.duration);
    } else {
      cpuBusyTime = roundTime(cpuBusyTime + segment.duration);
    }
  }

  const totalElapsedTime = roundTime(cpuBusyTime + cpuIdleTime);
  const cpuUtilization =
    totalElapsedTime > 0 ? (cpuBusyTime / totalElapsedTime) * 100 : 0;
  const throughput =
    totalElapsedTime > 0 ? totalProcesses / totalElapsedTime : 0;

  return {
    timeQuantum: simulationResult.summary?.timeQuantum ?? null,
    totalProcesses,
    processMetrics,
    averageTurnaroundTime,
    averageWaitingTime,
    cpuBusyTime,
    cpuIdleTime,
    totalElapsedTime,
    cpuUtilization,
    throughput,
  };
}

/**
 * Formats a numeric value up to `decimals` decimal places, stripping unnecessary trailing zeros.
 */
export function formatMetricValue(value, decimals = 2) {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return '0';
  }
  return Number(value.toFixed(decimals)).toString();
}
