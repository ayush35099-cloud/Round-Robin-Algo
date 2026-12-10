import { ArrowRight, Trash2 } from 'lucide-react';
import { useState } from 'react';
import DeleteConfirmation from '../components/process/DeleteConfirmation';
import ProcessForm from '../components/process/ProcessForm';
import ProcessTable from '../components/process/ProcessTable';
import { useProcesses } from '../hooks/useProcesses';

/**
 * Phase 3 Process Management page.
 */
export default function ProcessManager({ onNavigate }) {
  const {
    processes,
    addProcess,
    updateProcess,
    deleteProcess,
    clearProcesses,
  } = useProcesses();

  const [editingProcess, setEditingProcess] = useState(null);
  const [confirmingClear, setConfirmingClear] = useState(false);

  const handleAdd = (process) => {
    addProcess(process);
  };

  const handleSaveEdit = (originalId, updatedProcess) => {
    updateProcess(originalId, updatedProcess);
    setEditingProcess(null);
  };

  const handleDelete = (id) => {
    deleteProcess(id);
    if (editingProcess && editingProcess.id === id) {
      setEditingProcess(null);
    }
  };

  const handleConfirmClear = () => {
    clearProcesses();
    setEditingProcess(null);
    setConfirmingClear(false);
  };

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
            Phase 03 · Input Queue
          </p>
          <h1
            className="font-serif-heading mt-2 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Process Management
          </h1>
          <p
            className="mt-3 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            Create and manage processes before executing the Round Robin CPU
            scheduling simulation.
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
            {processes.length === 1 ? 'Process' : 'Processes'}
          </span>
        </div>
      </section>

      {/* Add / Edit Process Form */}
      <ProcessForm
        key={editingProcess ? editingProcess.id : 'new'}
        processes={processes}
        editingProcess={editingProcess}
        onAdd={handleAdd}
        onSaveEdit={handleSaveEdit}
        onCancelEdit={() => setEditingProcess(null)}
      />

      {/* Process Controls & Table */}
      <section aria-labelledby="process-queue-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <h2
              id="process-queue-heading"
              className="font-serif-heading text-2xl font-semibold tracking-tight"
              style={{ color: 'var(--text-heading)' }}
            >
              Process Queue
            </h2>
            <span
              className="text-xs font-medium tracking-wider uppercase tabular-nums"
              style={{ color: 'var(--text-muted)' }}
            >
              {processes.length} {processes.length === 1 ? 'entry' : 'entries'}
            </span>
          </div>

          <button
            type="button"
            disabled={processes.length === 0 || confirmingClear}
            onClick={() => setConfirmingClear(true)}
            className="theme-transition inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-semibold tracking-wider uppercase cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-error)',
            }}
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All Processes</span>
          </button>
        </div>

        {confirmingClear && processes.length > 0 && (
          <DeleteConfirmation
            count={processes.length}
            onConfirm={handleConfirmClear}
            onCancel={() => setConfirmingClear(false)}
          />
        )}

        <ProcessTable
          processes={processes}
          editingId={editingProcess ? editingProcess.id : null}
          onEdit={(process) => {
            setEditingProcess(process);
            setConfirmingClear(false);
          }}
          onDelete={handleDelete}
        />
      </section>

      {/* Navigation to Scheduler */}
      <section
        className="flex flex-col justify-between gap-4 border-t pt-6 sm:flex-row sm:items-center"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p
            className="text-sm font-medium"
            style={{ color: 'var(--text-heading)' }}
          >
            Ready for scheduling configuration?
          </p>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            Your process queue is saved automatically and will feed the
            Scheduler module in Phase 4.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('scheduler')}
          className="theme-transition inline-flex w-fit items-center gap-2.5 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-accent)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-on-accent)',
          }}
        >
          <span>Go to Scheduler</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </section>
    </div>
  );
}
