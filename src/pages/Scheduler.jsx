import { ArrowRight, Clock, Cpu, ListChecks, Play, RotateCcw } from 'lucide-react';

/**
 * Phase 4 Round Robin Scheduler page.
 */
export default function Scheduler({ processes, schedulerState, onNavigate }) {
  const {
    timeQuantumInput,
    quantumError,
    simulationError,
    result,
    updateTimeQuantum,
    runSimulation,
    resetResults,
  } = schedulerState;

  const handleSubmit = (event) => {
    event.preventDefault();
    runSimulation();
  };

  return (
    <div className="space-y-10 pb-8">
      {/* A. Header */}
      <section
        className="flex flex-col justify-between gap-4 border-b pb-8 sm:flex-row sm:items-end"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p
            className="text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Phase 04 · Execution Engine
          </p>
          <h1
            className="font-serif-heading mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Round Robin Scheduler
          </h1>
          <p
            className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            Configure the time quantum and simulate fair CPU scheduling across
            your processes.
          </p>
        </div>

        <div
          className="inline-flex w-fit shrink-0 items-center gap-2 border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-heading)',
          }}
        >
          <span>{processes.length}</span>
          <span style={{ color: 'var(--text-muted)' }}>
            {processes.length === 1 ? 'Process Ready' : 'Processes Ready'}
          </span>
        </div>
      </section>

      {/* B. Process Summary */}
      <section aria-labelledby="scheduler-processes-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2
            id="scheduler-processes-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Input Process Queue
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('process-manager')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
            style={{ color: 'var(--text-heading)' }}
          >
            <span>Manage Processes</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {processes.length === 0 ? (
          <div
            className="border p-8 text-center"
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
              <ListChecks className="h-5 w-5" />
            </div>
            <h3
              className="font-serif-heading mt-4 text-xl font-semibold"
              style={{ color: 'var(--text-heading)' }}
            >
              No Processes Available
            </h3>
            <p
              className="mx-auto mt-2 max-w-md text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              Add processes in the Process Manager first to configure a time
              quantum and run the Round Robin scheduler.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('process-manager')}
              className="theme-transition mt-5 inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-accent)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-on-accent)',
              }}
            >
              <span>Open Process Manager</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div
            className="overflow-x-auto border"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <table className="w-full min-w-[360px] border-collapse text-left">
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
                    Process ID
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Arrival Time
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Burst Time
                  </th>
                </tr>
              </thead>
              <tbody
                className="divide-y"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                {processes.map((proc) => (
                  <tr key={proc.id}>
                    <td
                      className="px-4 py-3 text-sm font-semibold"
                      style={{ color: 'var(--text-heading)' }}
                    >
                      {proc.id}
                    </td>
                    <td
                      className="px-4 py-3 text-sm tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {proc.arrivalTime}
                    </td>
                    <td
                      className="px-4 py-3 text-sm tabular-nums"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {proc.burstTime}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* C & D. Time Quantum Input & Run Simulation */}
      <section
        aria-labelledby="quantum-config-heading"
        className="border p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div
          className="border-b pb-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <h2
            id="quantum-config-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Time Quantum Configuration
          </h2>
          <p className="mt-1 text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            The Time Quantum (q) is the maximum CPU time slice allocated to a
            process per turn before it is preempted and returned to the ready
            queue.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="max-w-xs">
            <label
              htmlFor="time-quantum-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Time Quantum (q)
            </label>
            <input
              id="time-quantum-input"
              name="timeQuantum"
              type="number"
              min="0.0001"
              step="any"
              value={timeQuantumInput}
              onChange={(e) => updateTimeQuantum(e.target.value)}
              placeholder="e.g. 2"
              aria-invalid={Boolean(quantumError)}
              aria-describedby={quantumError ? 'quantum-error' : undefined}
              className="theme-transition mt-2 w-full border px-3.5 py-2.5 text-sm tabular-nums outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: quantumError
                  ? 'var(--text-error)'
                  : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {quantumError && (
              <p
                id="quantum-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {quantumError}
              </p>
            )}
          </div>

          {simulationError && (
            <p
              role="alert"
              className="border px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--text-error)',
                color: 'var(--text-error)',
              }}
            >
              {simulationError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="theme-transition inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-accent)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-on-accent)',
              }}
            >
              <Play className="h-3.5 w-3.5" />
              <span>Run Simulation</span>
            </button>

            {result && (
              <button
                type="button"
                onClick={resetResults}
                className="theme-transition inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Results</span>
              </button>
            )}
          </div>
        </form>
      </section>

      {/* E & F. Results Summary & Execution Timeline Preview */}
      {result && (
        <div className="space-y-10">
          <section aria-labelledby="results-summary-heading">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h2
                id="results-summary-heading"
                className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-heading)' }}
              >
                Simulation Summary
              </h2>
              <span
                className="text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Quantum q = {result.summary.timeQuantum}
              </span>
            </div>

            <div
              className="grid border sm:grid-cols-2 lg:grid-cols-5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {[
                {
                  label: 'Total Processes',
                  value: result.summary.totalProcesses,
                },
                {
                  label: 'Simulation Time',
                  value: result.summary.totalSimulationTime,
                },
                {
                  label: 'CPU Busy Time',
                  value: result.summary.totalBusyTime,
                },
                {
                  label: 'CPU Idle Time',
                  value: result.summary.totalIdleTime,
                },
                {
                  label: 'Context Switches',
                  value: result.summary.contextSwitches,
                },
              ].map((metric, idx, arr) => (
                <div
                  key={metric.label}
                  className={`p-5 ${
                    idx < arr.length - 1 ? 'border-b lg:border-b-0 lg:border-r' : ''
                  }`}
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <p
                    className="text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {metric.label}
                  </p>
                  <p
                    className="font-serif-heading mt-2 text-3xl font-semibold tabular-nums"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="timeline-preview-heading" className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2
                id="timeline-preview-heading"
                className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
                style={{ color: 'var(--text-heading)' }}
              >
                Execution Timeline
              </h2>
              <span
                className="text-xs font-medium tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                {result.timeline.length}{' '}
                {result.timeline.length === 1 ? 'segment' : 'segments'}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex-1 border p-4 text-xs"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <span
                  className="font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Execution Sequence:{' '}
                </span>
                <span
                  className="font-medium"
                  style={{ color: 'var(--text-heading)' }}
                >
                  {result.executionSequence.join(' → ')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('gantt-chart')}
                className="theme-transition inline-flex shrink-0 items-center gap-2 border px-4 py-3.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-accent)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <span>View Gantt Chart</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="overflow-x-auto border"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <table className="w-full min-w-[440px] border-collapse text-left">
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
                      Start Time
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      End Time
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
                  {result.timeline.map((segment, index) => (
                    <tr
                      key={`${segment.processId}-${segment.startTime}-${index}`}
                      style={{
                        backgroundColor: segment.isIdle
                          ? 'var(--bg-canvas)'
                          : 'transparent',
                      }}
                    >
                      <td className="px-4 py-3 text-sm font-semibold">
                        <span className="inline-flex items-center gap-2">
                          {segment.isIdle ? (
                            <Clock
                              className="h-3.5 w-3.5"
                              style={{ color: 'var(--text-muted)' }}
                            />
                          ) : (
                            <Cpu
                              className="h-3.5 w-3.5"
                              style={{ color: 'var(--text-heading)' }}
                            />
                          )}
                          <span
                            style={{
                              color: segment.isIdle
                                ? 'var(--text-muted)'
                                : 'var(--text-heading)',
                            }}
                          >
                            {segment.isIdle ? 'CPU IDLE' : segment.processId}
                          </span>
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
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
