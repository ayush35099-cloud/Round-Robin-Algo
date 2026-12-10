import { ArrowRight, BarChart3 } from 'lucide-react';
import { useMemo } from 'react';
import MetricExplanations from '../components/performance/MetricExplanations';
import PerformanceSummary from '../components/performance/PerformanceSummary';
import ProcessMetricsTable from '../components/performance/ProcessMetricsTable';
import UtilizationAndThroughput from '../components/performance/UtilizationAndThroughput';
import { calculatePerformanceMetrics } from '../utils/performanceMetrics';

/**
 * Phase 6 Performance Analysis page consuming live Round Robin simulation results.
 */
export default function PerformanceAnalysis({ result, onNavigate }) {
  const metrics = useMemo(() => calculatePerformanceMetrics(result), [result]);

  return (
    <div className="space-y-10 pb-8">
      {/* Header */}
      <section
        className="border-b pb-8"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <p
          className="text-xs font-medium tracking-[0.2em] uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Phase 06 · Quantitative Evaluation
        </p>
        <h1
          className="font-serif-heading mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
          style={{ color: 'var(--text-heading)' }}
        >
          Performance Analysis
        </h1>
        <p
          className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
          style={{ color: 'var(--text-primary)' }}
        >
          Understand how efficiently the CPU executes processes using Round
          Robin scheduling.
        </p>
      </section>

      {!metrics ? (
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
            <BarChart3 className="h-5 w-5" />
          </div>

          <h2
            className="font-serif-heading mt-4 text-2xl font-semibold"
            style={{ color: 'var(--text-heading)' }}
          >
            No performance data available.
          </h2>

          <p
            className="mx-auto mt-2 max-w-md text-sm leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            Run a Round Robin simulation in the Scheduler to compute Completion
            Time, Turnaround Time, Waiting Time, CPU Utilization, and
            Throughput.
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
        <div className="space-y-10">
          <PerformanceSummary metrics={metrics} />
          <ProcessMetricsTable metrics={metrics} />
          <UtilizationAndThroughput metrics={metrics} />
          <MetricExplanations />
        </div>
      )}
    </div>
  );
}
