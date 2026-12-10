import { Clock, Cpu } from 'lucide-react';

/**
 * Chronological execution segment table including CPU idle intervals.
 */
export default function TimelineTable({
  timeline,
  colorMap,
  activeIndex,
  onSelectSegment,
}) {
  return (
    <section aria-labelledby="timeline-table-heading" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2
          id="timeline-table-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight"
          style={{ color: 'var(--text-heading)' }}
        >
          Timeline Details
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          {timeline.length} chronological{' '}
          {timeline.length === 1 ? 'segment' : 'segments'}
        </span>
      </div>

      <div
        className="overflow-x-auto border"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <table className="w-full min-w-[480px] border-collapse text-left">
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
                Segment
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Process
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Start
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                End
              </th>
              <th
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Duration
              </th>
            </tr>
          </thead>
          <tbody
            className="divide-y"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {timeline.map((segment, index) => {
              const isHighlighted = activeIndex === index;
              const swatch = segment.isIdle
                ? null
                : colorMap[segment.processId];

              return (
                <tr
                  key={`${segment.processId}-${segment.startTime}-${index}`}
                  onMouseEnter={() => onSelectSegment(index)}
                  onMouseLeave={() => onSelectSegment(null)}
                  className="theme-transition"
                  style={{
                    backgroundColor: isHighlighted
                      ? 'var(--bg-surface-hover)'
                      : segment.isIdle
                        ? 'var(--bg-canvas)'
                        : 'transparent',
                  }}
                >
                  <td
                    className="px-4 py-3 text-xs font-semibold tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    #{index + 1}
                  </td>
                  <td className="px-4 py-3 text-sm font-semibold">
                    <span className="inline-flex items-center gap-2.5">
                      {segment.isIdle ? (
                        <Clock
                          className="h-3.5 w-3.5"
                          style={{ color: 'var(--text-muted)' }}
                        />
                      ) : (
                        <span
                          className="inline-flex h-3 w-3 shrink-0 border"
                          style={{
                            backgroundColor: swatch?.background,
                            borderColor: swatch?.border,
                          }}
                          aria-hidden="true"
                        />
                      )}
                      {segment.isIdle ? (
                        <span style={{ color: 'var(--text-muted)' }}>
                          CPU IDLE
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-heading)' }}>
                          <Cpu className="h-3.5 w-3.5 opacity-75" />
                          <span>{segment.processId}</span>
                        </span>
                      )}
                    </span>
                  </td>
                  <td
                    className="px-4 py-3 text-sm tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {segment.startTime}
                  </td>
                  <td
                    className="px-4 py-3 text-sm tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {segment.endTime}
                  </td>
                  <td
                    className="px-4 py-3 text-sm tabular-nums"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {segment.duration}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
