const ALGORITHM_NOTES = [
  {
    name: 'FCFS (First Come First Served)',
    summary:
      'Processes execute strictly in order of arrival. Non-preemptive; simple to implement, but short jobs arriving behind a long job can experience the convoy effect.',
  },
  {
    name: 'SJF (Shortest Job First)',
    summary:
      'Among arrived processes, the shortest CPU burst is selected next. Non-preemptive; often minimizes average waiting time, though long jobs may wait if short jobs keep arriving.',
  },
  {
    name: 'Priority Scheduling',
    summary:
      'Among arrived processes, the highest priority (smallest priority number) executes next. Non-preemptive; useful when urgent tasks must finish before background work.',
  },
  {
    name: 'Round Robin (RR)',
    summary:
      'Preemptive time-sharing: each ready process runs for at most one fixed time quantum in circular FIFO order, ensuring fair CPU progress and responsive turnaround.',
  },
];

/**
 * Workload-driven best-performing algorithm insights and concise algorithm explanations.
 */
export default function ComparisonInsights({ comparison }) {
  const { insights } = comparison;

  return (
    <div className="space-y-10">
      <section aria-labelledby="insights-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="insights-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Best-Performing Algorithm Insights
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Derived from current workload
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {insights.map((insight) => (
            <div
              key={insight.metricKey}
              className="border p-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p
                className="text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                {insight.label}
              </p>
              <p
                className="mt-2 text-sm font-medium leading-relaxed"
                style={{ color: 'var(--text-heading)' }}
              >
                {insight.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="algo-explanations-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="algo-explanations-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Algorithm Explanations
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Scheduling rules &amp; trade-offs
          </span>
        </div>

        <div
          className="divide-y border"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          {ALGORITHM_NOTES.map((item) => (
            <div
              key={item.name}
              className="grid gap-2 p-5 md:grid-cols-12 md:items-center"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h3
                className="text-sm font-semibold md:col-span-4"
                style={{ color: 'var(--text-heading)' }}
              >
                {item.name}
              </h3>
              <p
                className="text-xs leading-relaxed md:col-span-8"
                style={{ color: 'var(--text-muted)' }}
              >
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
