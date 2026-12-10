import { ArrowRight, GitCompareArrows, Play, RotateCcw } from 'lucide-react';

/**
 * Controls for running and clearing the 4-algorithm scheduling comparison.
 */
export default function ComparisonControls({
  processes,
  timeQuantumInput,
  quantumError,
  comparisonError,
  hasComparison,
  onQuantumChange,
  onRun,
  onClear,
  onNavigate,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onRun();
  };

  return (
    <section
      aria-labelledby="comparison-controls-heading"
      className="border p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        className="flex flex-wrap items-baseline justify-between gap-3 border-b pb-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h2
            id="comparison-controls-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Comparison Configuration
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            All four algorithms run on the exact same process snapshot from
            Process Manager.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('process-manager')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
          style={{ color: 'var(--text-heading)' }}
        >
          <span>Edit Processes ({processes.length})</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {processes.length === 0 ? (
        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <GitCompareArrows
              className="h-5 w-5 shrink-0"
              style={{ color: 'var(--text-muted)' }}
            />
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Add at least one process in Process Manager to compare FCFS, SJF,
              Priority, and Round Robin.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('process-manager')}
            className="theme-transition inline-flex shrink-0 items-center gap-2 border px-4 py-2 text-xs font-semibold tracking-widest uppercase cursor-pointer"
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
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="max-w-xs">
            <label
              htmlFor="comparison-quantum-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Round Robin Time Quantum (q)
            </label>
            <input
              id="comparison-quantum-input"
              name="comparisonQuantum"
              type="number"
              min="0.0001"
              step="any"
              value={timeQuantumInput}
              onChange={(e) => onQuantumChange(e.target.value)}
              placeholder="e.g. 2"
              aria-invalid={Boolean(quantumError)}
              aria-describedby={
                quantumError ? 'comparison-quantum-error' : undefined
              }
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
                id="comparison-quantum-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {quantumError}
              </p>
            )}
          </div>

          {comparisonError && (
            <p
              role="alert"
              className="border px-4 py-2.5 text-xs font-medium"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--text-error)',
                color: 'var(--text-error)',
              }}
            >
              {comparisonError}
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
              <span>Run Comparison</span>
            </button>

            {hasComparison && (
              <button
                type="button"
                onClick={onClear}
                className="theme-transition inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-canvas)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Clear Comparison</span>
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
