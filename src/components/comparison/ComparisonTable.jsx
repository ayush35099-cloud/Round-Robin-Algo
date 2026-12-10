import { COMPARISON_METRICS } from '../../utils/algorithmComparison';
import { formatMetricValue } from '../../utils/performanceMetrics';

/**
 * Side-by-side metric comparison table highlighting best values and ties.
 */
export default function ComparisonTable({ comparison }) {
  const { entries, bestByMetric } = comparison;

  return (
    <section aria-labelledby="comparison-table-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="comparison-table-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-heading)' }}
        >
          Performance Comparison Table
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Best values highlighted (ties preserved)
        </span>
      </div>

      <div
        className="overflow-x-auto border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr
              className="border-b"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <th
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Metric
              </th>
              {entries.map((entry) => (
                <th
                  key={entry.algorithm}
                  scope="col"
                  className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {entry.algorithm}
                </th>
              ))}
            </tr>
          </thead>

          <tbody
            className="divide-y"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {COMPARISON_METRICS.map((spec) => {
              const best = bestByMetric[spec.key];

              return (
                <tr key={spec.key}>
                  <td className="px-4 py-3.5">
                    <span
                      className="block text-sm font-semibold"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {spec.label}
                    </span>
                    <span
                      className="block text-[11px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {spec.direction === 'min' ? 'Lower is better' : 'Higher is better'}
                    </span>
                  </td>

                  {entries.map((entry) => {
                    const value = entry.metrics[spec.key];
                    const formatted =
                      spec.unit === '%'
                        ? `${formatMetricValue(value, spec.decimals)}%`
                        : formatMetricValue(value, spec.decimals);
                    const isWinner = best.winners.includes(entry.algorithm);

                    return (
                      <td
                        key={`${spec.key}-${entry.algorithm}`}
                        className="px-4 py-3.5 text-right tabular-nums"
                        style={{
                          backgroundColor: isWinner
                            ? 'var(--bg-surface-hover)'
                            : 'transparent',
                        }}
                      >
                        <span
                          className={`text-sm ${
                            isWinner ? 'font-bold' : 'font-medium'
                          }`}
                          style={{ color: 'var(--text-heading)' }}
                        >
                          {formatted}
                        </span>
                        {isWinner && (
                          <span
                            className="ml-2 inline-block border px-1.5 py-0.5 text-[10px] font-semibold tracking-wider uppercase"
                            style={{
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-heading)',
                            }}
                          >
                            {best.isTie ? 'Tie' : 'Best'}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        Note: The optimal algorithm depends on the selected metric and workload
        characteristics (arrival spread, burst variance, and time quantum).
      </p>
    </section>
  );
}
