import { useMemo } from 'react';
import { IDLE_STYLE } from '../../utils/ganttColors';

/**
 * Proportional horizontal Gantt chart with aligned timestamps and hover/tap inspection.
 */
export default function HorizontalGanttChart({
  timeline,
  totalDuration,
  colorMap,
  activeIndex,
  onSelectSegment,
}) {
  const markers = useMemo(() => {
    if (!timeline.length || totalDuration <= 0) {
      return [];
    }

    const points = [timeline[0].startTime];
    for (const seg of timeline) {
      if (points[points.length - 1] !== seg.endTime) {
        points.push(seg.endTime);
      }
    }
    return points;
  }, [timeline, totalDuration]);

  const activeSegment =
    activeIndex !== null && timeline[activeIndex] ? timeline[activeIndex] : null;

  const minTrackWidth = Math.max(620, timeline.length * 76);

  return (
    <section
      aria-labelledby="gantt-visual-heading"
      className="border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--border-subtle)' }}>
        <div>
          <h2
            id="gantt-visual-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Execution Timeline
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            Block widths are proportional to execution duration. Hover or tap any
            segment to inspect its interval.
          </p>
        </div>

        {/* Accessible Segment Inspector (works for both desktop hover and mobile tap) */}
        <div
          aria-live="polite"
          className="border px-3 py-2 text-xs"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {activeSegment ? (
            <div className="flex flex-wrap items-center gap-3 tabular-nums">
              <span
                className="font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {activeSegment.isIdle ? 'CPU IDLE' : activeSegment.processId}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {activeSegment.startTime} → {activeSegment.endTime}
              </span>
              <span>
                Duration: <strong>{activeSegment.duration}</strong>
              </span>
            </div>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>
              Select or hover a block to inspect details
            </span>
          )}
        </div>
      </div>

      {/* Horizontally scrollable chart track */}
      <div className="mt-6 overflow-x-auto pb-2">
        <div style={{ minWidth: `${minTrackWidth}px` }}>
          {/* Execution Blocks */}
          <div
            className="flex h-16 w-full border"
            style={{ borderColor: 'var(--border-strong)' }}
            role="list"
            aria-label="CPU execution segments"
          >
            {timeline.map((segment, index) => {
              const widthPercent = (segment.duration / totalDuration) * 100;
              const isHighlighted = activeIndex === index;
              const isDimmed = activeIndex !== null && !isHighlighted;
              const style = segment.isIdle
                ? IDLE_STYLE
                : colorMap[segment.processId];

              return (
                <button
                  key={`${segment.processId}-${segment.startTime}-${index}`}
                  type="button"
                  role="listitem"
                  onMouseEnter={() => onSelectSegment(index)}
                  onMouseLeave={() => onSelectSegment(null)}
                  onFocus={() => onSelectSegment(index)}
                  onBlur={() => onSelectSegment(null)}
                  onClick={() =>
                    onSelectSegment(isHighlighted ? null : index)
                  }
                  title={`${segment.isIdle ? 'CPU IDLE' : segment.processId}: ${segment.startTime}–${segment.endTime} (Duration: ${segment.duration})`}
                  aria-label={`${segment.isIdle ? 'CPU IDLE' : segment.processId} from ${segment.startTime} to ${segment.endTime}, duration ${segment.duration}`}
                  style={{
                    width: `${widthPercent}%`,
                    background: style.background,
                    color: style.text,
                    opacity: isDimmed ? 0.65 : 1,
                    outline: isHighlighted
                      ? '2px solid var(--text-heading)'
                      : 'none',
                    outlineOffset: '-2px',
                  }}
                  className={`relative flex h-full shrink-0 flex-col items-center justify-center overflow-hidden px-1 text-center transition-opacity duration-150 cursor-pointer ${
                    index < timeline.length - 1 ? 'border-r' : ''
                  }`}
                >
                  <span className="truncate text-xs font-semibold tracking-tight">
                    {segment.isIdle ? 'IDLE' : segment.processId}
                  </span>
                  <span className="truncate text-[10px] opacity-85 tabular-nums">
                    {segment.startTime}–{segment.endTime}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Aligned Time Markers */}
          <div className="relative mt-1 h-7 w-full" aria-hidden="true">
            {markers.map((time, idx) => {
              const leftPercent = (time / totalDuration) * 100;
              let transform = 'translateX(-50%)';
              if (idx === 0) {
                transform = 'translateX(0%)';
              } else if (idx === markers.length - 1) {
                transform = 'translateX(-100%)';
              }

              return (
                <div
                  key={`marker-${time}-${idx}`}
                  className="absolute top-0 flex flex-col items-center"
                  style={{
                    left: `${leftPercent}%`,
                    transform,
                  }}
                >
                  <span
                    className="h-2 w-px"
                    style={{ backgroundColor: 'var(--border-strong)' }}
                  />
                  <span
                    className="mt-0.5 text-[11px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {time}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
