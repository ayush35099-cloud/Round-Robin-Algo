import { formatMetricValue } from '../../utils/performanceMetrics';

/**
 * Process-wise Completion, Turnaround, and Waiting Time table with highlighted Average row.
 */
export default function ProcessMetricsTable({ metrics }) {
  return (
    <section aria-labelledby="process-metrics-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="process-metrics-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-heading)' }}
        >
          Process-Wise Performance
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          CT · TAT · WT breakdown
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
                Process
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Arrival Time
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Burst Time
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Completion Time
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Turnaround Time
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Waiting Time
              </th>
            </tr>
          </thead>

          <tbody
            className="divide-y"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {metrics.processMetrics.map((proc) => (
              <tr key={proc.id}>
                <td
                  className="px-4 py-3 text-sm font-semibold"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {proc.id}
                </td>
                <td
                  className="px-4 py-3 text-right text-sm tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {formatMetricValue(proc.arrivalTime, 2)}
                </td>
                <td
                  className="px-4 py-3 text-right text-sm tabular-nums"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {formatMetricValue(proc.burstTime, 2)}
                </td>
                <td
                  className="px-4 py-3 text-right text-sm font-medium tabular-nums"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {formatMetricValue(proc.completionTime, 2)}
                </td>
                <td
                  className="px-4 py-3 text-right text-sm font-medium tabular-nums"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {formatMetricValue(proc.turnaroundTime, 2)}
                </td>
                <td
                  className="px-4 py-3 text-right text-sm font-medium tabular-nums"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {formatMetricValue(proc.waitingTime, 2)}
                </td>
              </tr>
            ))}
          </tbody>

          <tfoot>
            <tr
              className="border-t-2"
              style={{
                backgroundColor: 'var(--bg-surface-hover)',
                borderColor: 'var(--border-strong)',
              }}
            >
              <td
                className="px-4 py-3.5 text-xs font-bold tracking-wider uppercase"
                style={{ color: 'var(--text-heading)' }}
              >
                Average
              </td>
              <td
                className="px-4 py-3.5 text-right text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                —
              </td>
              <td
                className="px-4 py-3.5 text-right text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                —
              </td>
              <td
                className="px-4 py-3.5 text-right text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                —
              </td>
              <td
                className="px-4 py-3.5 text-right text-sm font-bold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {formatMetricValue(metrics.averageTurnaroundTime, 2)}
              </td>
              <td
                className="px-4 py-3.5 text-right text-sm font-bold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {formatMetricValue(metrics.averageWaitingTime, 2)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
