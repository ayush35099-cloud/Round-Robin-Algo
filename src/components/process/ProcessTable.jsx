import EmptyProcessState from './EmptyProcessState';
import ProcessRow from './ProcessRow';

/**
 * Responsive table displaying all configured processes.
 */
export default function ProcessTable({
  processes,
  editingId,
  onEdit,
  onDelete,
}) {
  if (processes.length === 0) {
    return <EmptyProcessState />;
  }

  return (
    <div
      className="overflow-x-auto border"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <table className="w-full min-w-[480px] border-collapse text-left">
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
            <th
              scope="col"
              className="px-4 py-3 text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Priority
            </th>
            <th
              scope="col"
              className="px-4 py-3 text-right text-[11px] font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              Actions
            </th>
          </tr>
        </thead>
        <tbody
          className="divide-y"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {processes.map((process) => (
            <ProcessRow
              key={process.id}
              process={process}
              isEditing={editingId === process.id}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
