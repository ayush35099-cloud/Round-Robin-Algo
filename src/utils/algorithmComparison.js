import { runFCFS } from '../algorithms/fcfs.js';
import { runPriority } from '../algorithms/priority.js';
import { runRoundRobin } from '../algorithms/roundRobin.js';
import { runSJF } from '../algorithms/sjf.js';
import {
  calculatePerformanceMetrics,
  formatMetricValue,
} from './performanceMetrics.js';
import {
  validateProcessesForScheduling,
  validateTimeQuantum,
} from './schedulingHelpers.js';

const EPSILON = 1e-9;

export const COMPARISON_METRICS = [
  {
    key: 'averageWaitingTime',
    label: 'Average Waiting Time',
    unit: 'time units',
    decimals: 2,
    direction: 'min',
    insightVerb: 'lowest average waiting time',
  },
  {
    key: 'averageTurnaroundTime',
    label: 'Average Turnaround Time',
    unit: 'time units',
    decimals: 2,
    direction: 'min',
    insightVerb: 'lowest average turnaround time',
  },
  {
    key: 'cpuUtilization',
    label: 'CPU Utilization',
    unit: '%',
    decimals: 2,
    direction: 'max',
    insightVerb: 'highest CPU utilization',
  },
  {
    key: 'throughput',
    label: 'Throughput',
    unit: 'processes / unit',
    decimals: 4,
    direction: 'max',
    insightVerb: 'highest throughput',
  },
];

/**
 * Finds all algorithms that tie for the best value of a given metric.
 */
export function findBestAlgorithms(entries, metricKey, direction = 'min') {
  if (!entries || entries.length === 0) {
    return { bestValue: null, winners: [], isTie: false };
  }

  let bestValue = entries[0].metrics[metricKey];
  for (const entry of entries) {
    const val = entry.metrics[metricKey];
    if (direction === 'min' ? val < bestValue : val > bestValue) {
      bestValue = val;
    }
  }

  const winners = entries
    .filter((entry) => Math.abs(entry.metrics[metricKey] - bestValue) <= EPSILON)
    .map((entry) => entry.algorithm);

  return {
    bestValue,
    winners,
    isTie: winners.length > 1,
  };
}

/**
 * Runs FCFS, SJF, Priority, and Round Robin on one immutable process snapshot
 * and computes consistent performance metrics, ties, and workload insights.
 */
export function runAlgorithmComparison(processes, timeQuantum) {
  const processCheck = validateProcessesForScheduling(processes);
  if (!processCheck.isValid) {
    throw new Error(processCheck.error);
  }

  const quantumCheck = validateTimeQuantum(timeQuantum);
  if (!quantumCheck.isValid) {
    throw new Error(quantumCheck.error);
  }

  const quantum = quantumCheck.value;

  const snapshot = processes.map((proc) => ({
    id: proc.id.trim(),
    arrivalTime: proc.arrivalTime,
    burstTime: proc.burstTime,
    priority:
      typeof proc.priority === 'number' &&
      Number.isFinite(proc.priority) &&
      proc.priority >= 1
        ? proc.priority
        : 1,
  }));

  const fcfsResult = runFCFS(snapshot);
  const sjfResult = runSJF(snapshot);
  const priorityResult = runPriority(snapshot);
  const rrRaw = runRoundRobin(snapshot, quantum);

  const rrResult = {
    algorithm: 'Round Robin',
    timeline: rrRaw.timeline,
    processResults: rrRaw.processResults,
    totalBusyTime: rrRaw.summary.totalBusyTime,
    totalIdleTime: rrRaw.summary.totalIdleTime,
    totalElapsedTime: rrRaw.summary.totalSimulationTime,
    summary: rrRaw.summary,
  };

  const rawResults = [fcfsResult, sjfResult, priorityResult, rrResult];

  const entries = rawResults.map((res) => ({
    algorithm: res.algorithm,
    result: res,
    metrics: calculatePerformanceMetrics(res),
  }));

  const bestByMetric = {};
  const insights = [];

  for (const spec of COMPARISON_METRICS) {
    const evaluation = findBestAlgorithms(entries, spec.key, spec.direction);
    bestByMetric[spec.key] = evaluation;

    const formattedVal =
      spec.unit === '%'
        ? `${formatMetricValue(evaluation.bestValue, spec.decimals)}%`
        : formatMetricValue(evaluation.bestValue, spec.decimals);

    const names = evaluation.winners.join(' & ');
    const summaryText = evaluation.isTie
      ? `${names} tied for the ${spec.insightVerb} (${formattedVal}) on this workload.`
      : `${names} achieved the ${spec.insightVerb} (${formattedVal}) on this workload.`;

    insights.push({
      metricKey: spec.key,
      label: spec.label,
      winners: evaluation.winners,
      isTie: evaluation.isTie,
      bestValue: evaluation.bestValue,
      formattedValue: formattedVal,
      text: summaryText,
    });
  }

  return {
    timeQuantum: quantum,
    processCount: snapshot.length,
    snapshot,
    entries,
    bestByMetric,
    insights,
  };
}
