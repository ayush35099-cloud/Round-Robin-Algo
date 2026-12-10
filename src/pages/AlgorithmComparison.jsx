import { GitCompareArrows } from 'lucide-react';
import ComparisonCharts from '../components/comparison/ComparisonCharts';
import ComparisonControls from '../components/comparison/ComparisonControls';
import ComparisonGanttGrid from '../components/comparison/ComparisonGanttGrid';
import ComparisonInsights from '../components/comparison/ComparisonInsights';
import ComparisonTable from '../components/comparison/ComparisonTable';

/**
 * Phase 8 CPU Scheduling Algorithm Comparison page.
 */
export default function AlgorithmComparison({
  processes,
  comparisonState,
  onNavigate,
}) {
  const {
    timeQuantumInput,
    quantumError,
    comparisonError,
    comparison,
    updateTimeQuantum,
    runComparison,
    clearComparison,
  } = comparisonState;

  return (
    <div className="space-y-10 pb-8">
      {/* Page Header */}
      <section
        className="flex flex-col justify-between gap-4 border-b pb-8 sm:flex-row sm:items-end"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p
            className="text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Phase 08 · Multi-Algorithm Evaluation
          </p>
          <h1
            className="font-serif-heading mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-heading)' }}
          >
            CPU Scheduling Comparison
          </h1>
          <p
            className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            Compare how different CPU scheduling algorithms handle the same set
            of processes.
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
          <span>4 Algorithms</span>
          <span style={{ color: 'var(--text-muted)' }}>·</span>
          <span>{processes.length} Processes</span>
        </div>
      </section>

      <ComparisonControls
        processes={processes}
        timeQuantumInput={timeQuantumInput}
        quantumError={quantumError}
        comparisonError={comparisonError}
        hasComparison={Boolean(comparison)}
        onQuantumChange={updateTimeQuantum}
        onRun={runComparison}
        onClear={clearComparison}
        onNavigate={onNavigate}
      />

      {!comparison ? (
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
            <GitCompareArrows className="h-5 w-5" />
          </div>
          <h2
            className="font-serif-heading mt-4 text-2xl font-semibold"
            style={{ color: 'var(--text-heading)' }}
          >
            No comparison generated yet.
          </h2>
          <p
            className="mx-auto mt-2 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            {processes.length === 0
              ? 'Add processes in Process Manager, then return here to compare FCFS, SJF, Priority, and Round Robin.'
              : 'Click Run Comparison above to evaluate FCFS, SJF, Priority, and Round Robin on your current process queue.'}
          </p>
        </section>
      ) : (
        <div className="space-y-12">
          <ComparisonTable comparison={comparison} />
          <ComparisonCharts comparison={comparison} />
          <ComparisonGanttGrid comparison={comparison} />
          <ComparisonInsights comparison={comparison} />
        </div>
      )}
    </div>
  );
}
