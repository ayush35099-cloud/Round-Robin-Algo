import { formatMetricValue } from '../../utils/performanceMetrics';

/**
 * Compact 4-metric summary strip at the top of Performance Analysis.
 */
export default function PerformanceSummary({ metrics }) {
  const items = [
    {
      label: 'Average Waiting Time',
      value: formatMetricValue(metrics.averageWaitingTime, 2),
      unit: 'time units',
    },
    {
      label: 'Average Turnaround Time',
      value: formatMetricValue(metrics.averageTurnaroundTime, 2),
      unit: 'time units',
    },
    {
      label: 'CPU Utilization',
      value: `${formatMetricValue(metrics.cpuUtilization, 2)}%`,
      unit: `${formatMetricValue(metrics.cpuBusyTime, 2)} / ${formatMetricValue(metrics.totalElapsedTime, 2)} busy`,
    },
    {
      label: 'Throughput',
      value: formatMetricValue(metrics.throughput, 4),
      unit: 'processes / unit',
    },
  ];

  return (
    <section aria-labelledby="performance-summary-heading">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="performance-summary-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-heading)' }}
        >
          Summary Metrics
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Quantum q = {metrics.timeQuantum} · {metrics.totalProcesses}{' '}
          {metrics.totalProcesses === 1 ? 'process' : 'processes'}
        </span>
      </div>

      <div
        className="grid border sm:grid-cols-2 lg:grid-cols-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {items.map((item, idx) => (
          <div
            key={item.label}
            className={`p-5 ${
              idx < items.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
            } ${idx < 2 ? 'sm:border-b lg:border-b-0' : ''} ${
              idx % 2 === 0 ? 'sm:border-r' : 'lg:border-r-0'
            }`}
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <p
              className="text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              {item.label}
            </p>
            <p
              className="font-serif-heading mt-2 text-3xl font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {item.value}
            </p>
            <p
              className="mt-1 text-xs tabular-nums"
              style={{ color: 'var(--text-muted)' }}
            >
              {item.unit}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
