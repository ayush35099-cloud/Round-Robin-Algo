const STATE_STYLES = {
  RUNNING: {
    backgroundColor: 'var(--bg-accent)',
    color: 'var(--text-on-accent)',
    borderColor: 'var(--border-strong)',
  },
  READY: {
    backgroundColor: 'var(--bg-canvas)',
    color: 'var(--text-heading)',
    borderColor: 'var(--border-strong)',
  },
  COMPLETED: {
    backgroundColor: 'var(--bg-surface-hover)',
    color: 'var(--text-heading)',
    borderColor: 'var(--border-subtle)',
  },
  'NOT ARRIVED': {
    backgroundColor: 'var(--bg-canvas)',
    color: 'var(--text-muted)',
    borderColor: 'var(--border-subtle)',
  },
};

/**
 * Displays live per-process execution states (NOT ARRIVED, READY, RUNNING, COMPLETED).
 */
export default function ProcessStatusPanel({ processStates, colorMap }) {
  if (!processStates || processStates.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="process-status-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="process-status-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-heading)' }}
        >
          Process Status
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Live queue &amp; CPU state
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {processStates.map((proc) => {
          const swatch = colorMap[proc.id];
          const badgeStyle =
            STATE_STYLES[proc.state] || STATE_STYLES['NOT ARRIVED'];

          return (
            <div
              key={proc.id}
              className="theme-transition flex items-center justify-between gap-3 border p-4"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor:
                  proc.state === 'RUNNING'
                    ? 'var(--border-strong)'
                    : 'var(--border-subtle)',
              }}
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span
                    className="h-3 w-3 shrink-0 border"
                    style={{
                      backgroundColor: swatch?.background,
                      borderColor: swatch?.border,
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {proc.id}
                  </span>
                </div>
                <p
                  className="mt-1 text-xs tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  AT {proc.arrivalTime} · BT {proc.burstTime}
                </p>
              </div>

              <span
                className="shrink-0 border px-2 py-1 text-[10px] font-semibold tracking-wider uppercase"
                style={badgeStyle}
              >
                {proc.state}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
