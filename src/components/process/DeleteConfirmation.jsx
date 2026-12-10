import { AlertTriangle } from 'lucide-react';

/**
 * Confirmation bar shown before clearing all saved processes.
 */
export default function DeleteConfirmation({ count, onConfirm, onCancel }) {
  return (
    <div
      role="alertdialog"
      aria-labelledby="clear-confirm-title"
      aria-describedby="clear-confirm-desc"
      className="flex flex-col justify-between gap-4 border p-5 sm:flex-row sm:items-center"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--text-error)',
      }}
    >
      <div className="flex items-start gap-3">
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0"
          style={{ color: 'var(--text-error)' }}
        />
        <div>
          <p
            id="clear-confirm-title"
            className="text-sm font-semibold"
            style={{ color: 'var(--text-heading)' }}
          >
            Clear all {count} {count === 1 ? 'process' : 'processes'}?
          </p>
          <p
            id="clear-confirm-desc"
            className="mt-0.5 text-xs"
            style={{ color: 'var(--text-muted)' }}
          >
            This removes every process from the queue and clears saved browser
            storage.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onCancel}
          className="theme-transition border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-primary)',
          }}
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onConfirm}
          className="theme-transition border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer"
          style={{
            backgroundColor: 'var(--text-error)',
            borderColor: 'var(--text-error)',
            color: 'var(--text-on-accent)',
          }}
        >
          Confirm Clear
        </button>
      </div>
    </div>
  );
}
