import { COMPARISON_METRICS } from '../../utils/algorithmComparison';
import { formatMetricValue } from '../../utils/performanceMetrics';

const BAR_COLORS = {
  FCFS: '#3D4D39',
  SJF: '#4A635D',
  Priority: '#8C5B3C',
  'Round Robin': '#66745F',
};

/**
 * Four restrained bar charts comparing Waiting Time, Turnaround Time,
 * CPU Utilization, and Throughput across algorithms.
 */
export default function ComparisonCharts({ comparison }) {
  const { entries } = comparison;

  return (
    <section aria-labelledby="comparison-charts-heading" className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="comparison-charts-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-heading)' }}
        >
          Performance Visualizations
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Relative metric comparison
        </span>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {COMPARISON_METRICS.map((spec) => {
          const maxVal =
            spec.unit === '%'
              ? 100
              : Math.max(...entries.map((e) => e.metrics[spec.key]), 0);

          return (
            <div
              key={spec.key}
              className="border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-baseline justify-between gap-2 border-b pb-3" style={{ borderColor: 'var(--border-subtle)' }}>
                <h3
                  className="font-serif-heading text-xl font-semibold"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {spec.label}
                </h3>
                <span
                  className="text-[11px] font-medium uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {spec.unit}
                </span>
              </div>

              <div className="mt-4 space-y-3.5">
                {entries.map((entry) => {
                  const val = entry.metrics[spec.key];
                  const widthPct = maxVal > 0 ? (val / maxVal) * 100 : 0;
                  const formatted =
                    spec.unit === '%'
                      ? `${formatMetricValue(val, spec.decimals)}%`
                      : formatMetricValue(val, spec.decimals);

                  return (
                    <div key={`${spec.key}-${entry.algorithm}`}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span
                          className="font-medium"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {entry.algorithm}
                        </span>
                        <span
                          className="font-semibold tabular-nums"
                          style={{ color: 'var(--text-heading)' }}
                        >
                          {formatted}
                        </span>
                      </div>
                      <div
                        className="h-2.5 w-full border"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--border-subtle)',
                        }}
                      >
                        <div
                          className="h-full transition-all duration-200"
                          style={{
                            width: `${Math.min(100, Math.max(0, widthPct))}%`,
                            backgroundColor:
                              BAR_COLORS[entry.algorithm] || 'var(--bg-accent)',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
