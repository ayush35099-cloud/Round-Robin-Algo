import { IDLE_STYLE } from '../../utils/ganttColors';

/**
 * Displays the colour swatch assigned to each process and CPU Idle state.
 */
export default function ProcessLegend({ legendItems, hasIdle }) {
  return (
    <div
      className="flex flex-wrap items-center gap-4 border px-4 py-3"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
      aria-label="Process colour legend"
    >
      <span
        className="text-[11px] font-semibold tracking-wider uppercase"
        style={{ color: 'var(--text-muted)' }}
      >
        Legend
      </span>

      <div className="flex flex-wrap items-center gap-4">
        {legendItems.map((item) => (
          <div key={item.processId} className="inline-flex items-center gap-2">
            <span
              className="h-3.5 w-3.5 shrink-0 border"
              style={{
                backgroundColor: item.style.background,
                borderColor: item.style.border,
              }}
              aria-hidden="true"
            />
            <span
              className="text-xs font-semibold tracking-tight"
              style={{ color: 'var(--text-heading)' }}
            >
              {item.processId}
            </span>
          </div>
        ))}

        {hasIdle && (
          <div className="inline-flex items-center gap-2">
            <span
              className="h-3.5 w-3.5 shrink-0 border border-dashed"
              style={{
                background: IDLE_STYLE.background,
                borderColor: IDLE_STYLE.border,
              }}
              aria-hidden="true"
            />
            <span
              className="text-xs font-medium tracking-tight"
              style={{ color: 'var(--text-muted)' }}
            >
              CPU IDLE
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
