import { Activity, ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import HorizontalGanttChart from '../components/gantt/HorizontalGanttChart';
import PlaybackControls from '../components/gantt/PlaybackControls';
import ProcessLegend from '../components/gantt/ProcessLegend';
import ProcessStatusPanel from '../components/gantt/ProcessStatusPanel';
import TimelineTable from '../components/gantt/TimelineTable';
import { usePlayback } from '../hooks/usePlayback';
import { buildProcessColorMap } from '../utils/ganttColors';

/**
 * Phase 5 & Phase 7 Gantt Chart and Interactive Playback page.
 */
export default function GanttChart({ result, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(null);

  const hasValidResult = Boolean(
    result &&
      Array.isArray(result.timeline) &&
      result.timeline.length > 0 &&
      result.summary &&
      result.summary.totalSimulationTime > 0,
  );

  const playback = usePlayback(hasValidResult ? result : null);

  const { colorMap, legendItems, hasIdle } = useMemo(
    () => buildProcessColorMap(hasValidResult ? result.timeline : []),
    [hasValidResult, result],
  );

  const highlightedIndex =
    activeIndex !== null
      ? activeIndex
      : playback.currentSegmentIndex >= 0
        ? playback.currentSegmentIndex
        : null;

  return (
    <div className="space-y-10 pb-8">
      {/* Chart Header */}
      <section
        className="flex flex-col justify-between gap-6 border-b pb-8 lg:flex-row lg:items-end"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p
            className="text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Phase 07 · Interactive Playback &amp; Timeline
          </p>
          <h1
            className="font-serif-heading mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-heading)' }}
          >
            CPU Execution Timeline
          </h1>
          <p
            className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            Visualize how the CPU distributes processing time across processes
            using the Round Robin scheduling algorithm.
          </p>
        </div>

        {hasValidResult && (
          <div
            className="grid shrink-0 grid-cols-3 border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="border-r px-4 py-2.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Quantum
              </span>
              <span
                className="font-serif-heading mt-0.5 block text-xl font-semibold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {result.summary.timeQuantum}
              </span>
            </div>

            <div
              className="border-r px-4 py-2.5"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Segments
              </span>
              <span
                className="font-serif-heading mt-0.5 block text-xl font-semibold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {result.timeline.length}
              </span>
            </div>

            <div className="px-4 py-2.5">
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Duration
              </span>
              <span
                className="font-serif-heading mt-0.5 block text-xl font-semibold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {result.summary.totalSimulationTime}
              </span>
            </div>
          </div>
        )}
      </section>

      {!hasValidResult ? (
        <section
          className="border p-10 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <div
            className="mx-auto flex h-10 w-10 items-center justify-center border"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-heading)',
            }}
          >
            <Activity className="h-5 w-5" />
          </div>

          <h2
            className="font-serif-heading mt-4 text-2xl font-semibold"
            style={{ color: 'var(--text-heading)' }}
          >
            No simulation available for playback.
          </h2>

          <p
            className="mx-auto mt-2 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            Configure a time quantum and run a Round Robin simulation in the
            Scheduler to generate the interactive CPU execution timeline.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('scheduler')}
            className="theme-transition mt-6 inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-on-accent)',
            }}
          >
            <span>Open Scheduler</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </section>
      ) : (
        <div className="space-y-8">
          <PlaybackControls
            playback={playback}
            totalDuration={result.summary.totalSimulationTime}
            totalSegments={result.timeline.length}
          />

          <ProcessLegend legendItems={legendItems} hasIdle={hasIdle} />

          <HorizontalGanttChart
            timeline={result.timeline}
            totalDuration={result.summary.totalSimulationTime}
            colorMap={colorMap}
            activeIndex={activeIndex}
            onSelectSegment={setActiveIndex}
            playbackSegmentIndex={playback.currentSegmentIndex}
            playbackStatus={playback.playbackStatus}
          />

          <ProcessStatusPanel
            processStates={playback.processStates}
            colorMap={colorMap}
          />

          <TimelineTable
            timeline={result.timeline}
            colorMap={colorMap}
            activeIndex={highlightedIndex}
            onSelectSegment={setActiveIndex}
          />
        </div>
      )}
    </div>
  );
}
