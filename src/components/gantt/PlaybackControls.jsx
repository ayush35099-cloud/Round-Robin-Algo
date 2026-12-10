import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';
import {
  formatSimulationTime,
  PLAYBACK_SPEEDS,
} from '../../utils/playbackHelpers';

/**
 * Interactive playback transport controls, simulation clock, and speed selector.
 */
export default function PlaybackControls({
  playback,
  totalDuration,
  totalSegments,
}) {
  const {
    currentSegmentIndex,
    currentTime,
    isPlaying,
    playbackSpeed,
    playbackStatus,
    activeSegment,
    canStepBackward,
    canStepForward,
    play,
    pause,
    reset,
    stepForward,
    stepBackward,
    setPlaybackSpeed,
  } = playback;

  const currentSegmentNumber =
    currentSegmentIndex >= 0 ? currentSegmentIndex + 1 : 0;

  const primaryLabel = isPlaying
    ? 'Pause'
    : playbackStatus === 'Paused'
      ? 'Resume'
      : 'Play';

  return (
    <section
      aria-labelledby="playback-controls-heading"
      className="border p-5 sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      {/* Top row: Clock, Segment Progress, Status */}
      <div
        className="flex flex-col justify-between gap-5 border-b pb-5 lg:flex-row lg:items-center"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p
              id="playback-controls-heading"
              className="text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Simulation Time
            </p>
            <p
              className="font-serif-heading mt-1 text-4xl font-semibold tabular-nums leading-none"
              style={{ color: 'var(--text-heading)' }}
              aria-live="polite"
            >
              {formatSimulationTime(currentTime)}
            </p>
          </div>

          <div
            className="h-10 w-px hidden sm:block"
            style={{ backgroundColor: 'var(--border-subtle)' }}
            aria-hidden="true"
          />

          <div className="flex flex-wrap items-center gap-5 text-xs">
            <div>
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Total Duration
              </span>
              <span
                className="mt-0.5 block font-semibold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {formatSimulationTime(totalDuration)} ({totalDuration})
              </span>
            </div>

            <div>
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Segment
              </span>
              <span
                className="mt-0.5 block font-semibold tabular-nums"
                style={{ color: 'var(--text-heading)' }}
              >
                {currentSegmentNumber} / {totalSegments}
              </span>
            </div>

            <div>
              <span
                className="block text-[10px] font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Status
              </span>
              <span
                className="mt-0.5 inline-block border px-2 py-0.5 text-[11px] font-semibold tracking-wider uppercase"
                style={{
                  backgroundColor:
                    playbackStatus === 'Playing'
                      ? 'var(--bg-accent)'
                      : 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color:
                    playbackStatus === 'Playing'
                      ? 'var(--text-on-accent)'
                      : 'var(--text-heading)',
                }}
              >
                {playbackStatus}
              </span>
            </div>
          </div>
        </div>

        {/* Speed Selector */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="mr-1 text-[11px] font-semibold tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Speed
          </span>
          {PLAYBACK_SPEEDS.map((speed) => {
            const isSelected = playbackSpeed === speed;
            return (
              <button
                key={speed}
                type="button"
                onClick={() => setPlaybackSpeed(speed)}
                aria-pressed={isSelected}
                className="theme-transition border px-2.5 py-1.5 text-xs font-semibold tabular-nums cursor-pointer"
                style={{
                  backgroundColor: isSelected
                    ? 'var(--bg-accent)'
                    : 'var(--bg-canvas)',
                  borderColor: isSelected
                    ? 'var(--border-strong)'
                    : 'var(--border-subtle)',
                  color: isSelected
                    ? 'var(--text-on-accent)'
                    : 'var(--text-primary)',
                }}
              >
                {speed}x
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom row: Transport Buttons + Active Segment Readout */}
      <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={isPlaying ? pause : play}
            className="theme-transition inline-flex items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-widest uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-on-accent)',
            }}
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            <span>{primaryLabel}</span>
          </button>

          <button
            type="button"
            onClick={stepBackward}
            disabled={!canStepBackward}
            aria-label="Step Backward"
            className="theme-transition inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-heading)',
            }}
          >
            <SkipBack className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Step Back</span>
          </button>

          <button
            type="button"
            onClick={stepForward}
            disabled={!canStepForward}
            aria-label="Step Forward"
            className="theme-transition inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-heading)',
            }}
          >
            <span className="hidden sm:inline">Step Forward</span>
            <SkipForward className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={reset}
            aria-label="Reset Simulation"
            className="theme-transition inline-flex items-center gap-1.5 border px-3 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>

        {/* Active Segment Info or Completion Banner */}
        <div
          className="border px-3.5 py-2 text-xs"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          {playbackStatus === 'Completed' ? (
            <span
              className="inline-flex items-center gap-2 font-semibold"
              style={{ color: 'var(--text-heading)' }}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Simulation completed.</span>
            </span>
          ) : activeSegment ? (
            <span className="tabular-nums">
              <strong style={{ color: 'var(--text-heading)' }}>
                {activeSegment.isIdle ? 'CPU IDLE' : activeSegment.processId}
              </strong>{' '}
              · {activeSegment.startTime} → {activeSegment.endTime} · Duration:{' '}
              <strong>{activeSegment.duration}</strong>
            </span>
          ) : (
            <span style={{ color: 'var(--text-muted)' }}>
              Press Play or Step Forward to begin playback
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
