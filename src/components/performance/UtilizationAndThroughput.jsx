import { formatMetricValue } from '../../utils/performanceMetrics';

/**
 * CPU Utilization and Throughput breakdown panels.
 */
export default function UtilizationAndThroughput({ metrics }) {
  const utilizationClamped = Math.min(
    100,
    Math.max(0, metrics.cpuUtilization),
  );

  return (
    <section
      aria-label="CPU Utilization and Throughput Analysis"
      className="grid gap-6 lg:grid-cols-2"
    >
      {/* CPU Utilization Analysis */}
      <div
        className="border p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-baseline justify-between gap-2">
          <h2
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            CPU Utilization
          </h2>
          <span
            className="font-serif-heading text-2xl font-semibold tabular-nums"
            style={{ color: 'var(--text-heading)' }}
          >
            {formatMetricValue(metrics.cpuUtilization, 2)}%
          </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Percentage of total elapsed simulation time spent actively executing
          processes (excluding CPU idle intervals).
        </p>

        {/* Restrained progress bar */}
        <div className="mt-5">
          <div
            className="h-3 w-full border"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
            }}
            role="progressbar"
            aria-valuenow={Number(formatMetricValue(utilizationClamped, 2))}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="CPU Utilization percentage"
          >
            <div
              className="h-full transition-all duration-200"
              style={{
                width: `${utilizationClamped}%`,
                backgroundColor: 'var(--bg-accent)',
              }}
            />
          </div>
        </div>

        <dl
          className="mt-6 grid grid-cols-3 gap-4 border-t pt-4 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>CPU Busy Time</dt>
            <dd
              className="mt-1 text-base font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {formatMetricValue(metrics.cpuBusyTime, 2)}
            </dd>
          </div>
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>CPU Idle Time</dt>
            <dd
              className="mt-1 text-base font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {formatMetricValue(metrics.cpuIdleTime, 2)}
            </dd>
          </div>
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>Total Elapsed</dt>
            <dd
              className="mt-1 text-base font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {formatMetricValue(metrics.totalElapsedTime, 2)}
            </dd>
          </div>
        </dl>
      </div>

      {/* Throughput Analysis */}
      <div
        className="flex flex-col justify-between border p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <h2
              className="font-serif-heading text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-heading)' }}
            >
              Throughput
            </h2>
            <span
              className="font-serif-heading text-2xl font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {formatMetricValue(metrics.throughput, 4)}
            </span>
          </div>

          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Rate at which the CPU completes processes across the full elapsed
            simulation window (processes per time unit).
          </p>
        </div>

        <dl
          className="mt-6 grid grid-cols-3 gap-4 border-t pt-4 text-xs"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>Completed</dt>
            <dd
              className="mt-1 text-base font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {metrics.totalProcesses}
            </dd>
          </div>
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>Simulation Time</dt>
            <dd
              className="mt-1 text-base font-semibold tabular-nums"
              style={{ color: 'var(--text-heading)' }}
            >
              {formatMetricValue(metrics.totalElapsedTime, 2)}
            </dd>
          </div>
          <div>
            <dt style={{ color: 'var(--text-muted)' }}>Unit</dt>
            <dd
              className="mt-1 text-xs font-medium"
              style={{ color: 'var(--text-primary)' }}
            >
              Processes / unit
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
