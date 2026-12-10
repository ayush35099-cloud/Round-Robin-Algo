import { ListChecks } from 'lucide-react';

/**
 * Editorial empty state shown when no processes are queued.
 */
export default function EmptyProcessState() {
  return (
    <div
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
        <ListChecks className="h-5 w-5" />
      </div>

      <h3
        className="font-serif-heading mt-4 text-2xl font-semibold"
        style={{ color: 'var(--text-heading)' }}
      >
        No Processes Queued
      </h3>

      <p
        className="mx-auto mt-2 max-w-md text-sm leading-relaxed"
        style={{ color: 'var(--text-muted)' }}
      >
        Use the form above to add processes with a unique Process ID,
        non-negative Arrival Time, and positive Burst Time.
      </p>
    </div>
  );
}
