import { Pencil, Trash2 } from 'lucide-react';

/**
 * Single row in the Process Management table.
 */
export default function ProcessRow({ process, isEditing, onEdit, onDelete }) {
  return (
    <tr
      className="theme-transition"
      style={{
        backgroundColor: isEditing
          ? 'var(--bg-surface-hover)'
          : 'transparent',
      }}
    >
      <td
        className="px-4 py-3.5 text-sm font-semibold tracking-tight whitespace-nowrap"
        style={{ color: 'var(--text-heading)' }}
      >
        {process.id}
      </td>
      <td
        className="px-4 py-3.5 text-sm tabular-nums whitespace-nowrap"
        style={{ color: 'var(--text-primary)' }}
      >
        {process.arrivalTime}
      </td>
      <td
        className="px-4 py-3.5 text-sm tabular-nums whitespace-nowrap"
        style={{ color: 'var(--text-primary)' }}
      >
        {process.burstTime}
      </td>
      <td
        className="px-4 py-3.5 text-sm tabular-nums whitespace-nowrap"
        style={{ color: 'var(--text-primary)' }}
      >
        {process.priority ?? 1}
      </td>
      <td className="px-4 py-3.5 text-right whitespace-nowrap">
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(process)}
            aria-label={`Edit process ${process.id}`}
            className="theme-transition inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium tracking-wide uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-heading)',
            }}
          >
            <Pencil className="h-3 w-3" />
            <span>Edit</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(process.id)}
            aria-label={`Delete process ${process.id}`}
            className="theme-transition inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-xs font-medium tracking-wide uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-error)',
            }}
          >
            <Trash2 className="h-3 w-3" />
            <span>Delete</span>
          </button>
        </div>
      </td>
    </tr>
  );
}
