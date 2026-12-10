const EXPLANATIONS = [
  {
    name: 'Completion Time (CT)',
    formula: 'CT = Timestamp when final burst unit finishes',
    description:
      'The exact point on the timeline when a process finishes all of its required CPU execution.',
  },
  {
    name: 'Turnaround Time (TAT)',
    formula: 'TAT = Completion Time − Arrival Time',
    description:
      'The total time elapsed from the moment a process enters the system until it finishes execution.',
  },
  {
    name: 'Waiting Time (WT)',
    formula: 'WT = Turnaround Time − Burst Time',
    description:
      'The total time a process spends waiting in the ready queue rather than actively running on the CPU.',
  },
  {
    name: 'CPU Utilization',
    formula: 'CPU Utilization = (CPU Busy Time / Total Elapsed Time) × 100',
    description:
      'The percentage of total simulation time during which the CPU is actively executing processes instead of sitting idle.',
  },
  {
    name: 'Throughput',
    formula: 'Throughput = Completed Processes / Total Elapsed Time',
    description:
      'The number of processes completed per unit of simulation time, measuring overall system completion rate.',
  },
];

/**
 * Student-friendly explanations and formulas for all performance metrics.
 */
export default function MetricExplanations() {
  return (
    <section aria-labelledby="explanations-heading" className="space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="explanations-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-heading)' }}
        >
          Understanding Performance Metrics
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Definitions &amp; formulas
        </span>
      </div>

      <div
        className="divide-y border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        {EXPLANATIONS.map((item) => (
          <div
            key={item.name}
            className="grid gap-3 p-5 md:grid-cols-12 md:items-center"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="md:col-span-4">
              <h3
                className="text-sm font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {item.name}
              </h3>
            </div>
            <div className="md:col-span-4">
              <code
                className="inline-block border px-2.5 py-1 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-heading)',
                }}
              >
                {item.formula}
              </code>
            </div>
            <p
              className="text-xs leading-relaxed md:col-span-4"
              style={{ color: 'var(--text-muted)' }}
            >
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
