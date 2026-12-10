import { useMemo, useState } from 'react';
import { buildProcessColorMap } from '../../utils/ganttColors';
import HorizontalGanttChart from '../gantt/HorizontalGanttChart';
import ProcessLegend from '../gantt/ProcessLegend';

/**
 * Displays separate Gantt Charts for FCFS, SJF, Priority, and Round Robin
 * using a consistent process colour map across all four timelines.
 */
export default function ComparisonGanttGrid({ comparison }) {
  const { entries } = comparison;
  const [activeByAlgo, setActiveByAlgo] = useState({});

  const { colorMap, legendItems, hasIdle } = useMemo(() => {
    const combinedTimeline = entries.flatMap((entry) => entry.result.timeline);
    return buildProcessColorMap(combinedTimeline);
  }, [entries]);

  return (
    <section aria-labelledby="gantt-comparison-heading" className="space-y-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="gantt-comparison-heading"
          className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
          style={{ color: 'var(--text-heading)' }}
        >
          Gantt Chart Comparison
        </h2>
        <span
          className="text-xs font-medium tracking-wider uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Consistent process colours across algorithms
        </span>
      </div>

      <ProcessLegend legendItems={legendItems} hasIdle={hasIdle} />

      <div className="space-y-6">
        {entries.map((entry) => (
          <div key={entry.algorithm} className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
              <h3
                className="font-serif-heading text-xl font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {entry.algorithm}
                {entry.algorithm === 'Round Robin'
                  ? ` (q = ${comparison.timeQuantum})`
                  : ''}
              </h3>
              <span
                className="text-xs tabular-nums"
                style={{ color: 'var(--text-muted)' }}
              >
                Elapsed: {entry.result.totalElapsedTime} · Busy:{' '}
                {entry.result.totalBusyTime} · Idle:{' '}
                {entry.result.totalIdleTime}
              </span>
            </div>

            <HorizontalGanttChart
              timeline={entry.result.timeline}
              totalDuration={entry.result.totalElapsedTime}
              colorMap={colorMap}
              activeIndex={activeByAlgo[entry.algorithm] ?? null}
              onSelectSegment={(idx) =>
                setActiveByAlgo((prev) => ({
                  ...prev,
                  [entry.algorithm]: idx,
                }))
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}
