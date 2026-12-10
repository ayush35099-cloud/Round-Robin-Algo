import { Check, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { validateProcessInput } from '../../utils/processValidation';

const INITIAL_VALUES = {
  id: '',
  arrivalTime: '',
  burstTime: '',
  priority: '1',
};

/**
 * Form for adding a new CPU process or editing an existing one.
 */
export default function ProcessForm({
  processes,
  editingProcess,
  onAdd,
  onSaveEdit,
  onCancelEdit,
}) {
  const [values, setValues] = useState(() =>
    editingProcess
      ? {
          id: editingProcess.id,
          arrivalTime: String(editingProcess.arrivalTime),
          burstTime: String(editingProcess.burstTime),
          priority: String(editingProcess.priority ?? 1),
        }
      : INITIAL_VALUES,
  );
  const [errors, setErrors] = useState({});

  const isEditing = Boolean(editingProcess);

  const handleChange = (field) => (event) => {
    const nextValue = event.target.value;
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const result = validateProcessInput(
      values,
      processes,
      editingProcess ? editingProcess.id : null,
    );

    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }

    if (isEditing) {
      onSaveEdit(editingProcess.id, result.normalized);
    } else {
      onAdd(result.normalized);
      setValues(INITIAL_VALUES);
    }
    setErrors({});
  };

  const handleCancel = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    onCancelEdit();
  };

  return (
    <section
      aria-labelledby="process-form-heading"
      className="border p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h2
            id="process-form-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            {isEditing ? `Edit Process (${editingProcess.id})` : 'Add Process'}
          </h2>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-muted)' }}>
            {isEditing
              ? 'Modify the process identifier, arrival time, burst length, or priority.'
              : 'Enter a unique Process ID along with arrival, CPU burst time, and priority (1 = highest).'}
          </p>
        </div>

        {isEditing && (
          <span
            className="border px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-heading)',
            }}
          >
            Editing Mode
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label
              htmlFor="process-id-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Process ID
            </label>
            <input
              id="process-id-input"
              name="processId"
              type="text"
              value={values.id}
              onChange={handleChange('id')}
              placeholder="e.g. P1"
              autoComplete="off"
              aria-invalid={Boolean(errors.id)}
              aria-describedby={errors.id ? 'process-id-error' : undefined}
              className="theme-transition mt-2 w-full border px-3.5 py-2.5 text-sm outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.id
                  ? 'var(--text-error)'
                  : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {errors.id && (
              <p
                id="process-id-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {errors.id}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="arrival-time-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Arrival Time
            </label>
            <input
              id="arrival-time-input"
              name="arrivalTime"
              type="number"
              min="0"
              step="any"
              value={values.arrivalTime}
              onChange={handleChange('arrivalTime')}
              placeholder="e.g. 0"
              aria-invalid={Boolean(errors.arrivalTime)}
              aria-describedby={
                errors.arrivalTime ? 'arrival-time-error' : undefined
              }
              className="theme-transition mt-2 w-full border px-3.5 py-2.5 text-sm tabular-nums outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.arrivalTime
                  ? 'var(--text-error)'
                  : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {errors.arrivalTime && (
              <p
                id="arrival-time-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {errors.arrivalTime}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="burst-time-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Burst Time
            </label>
            <input
              id="burst-time-input"
              name="burstTime"
              type="number"
              min="1"
              step="any"
              value={values.burstTime}
              onChange={handleChange('burstTime')}
              placeholder="e.g. 10"
              aria-invalid={Boolean(errors.burstTime)}
              aria-describedby={errors.burstTime ? 'burst-time-error' : undefined}
              className="theme-transition mt-2 w-full border px-3.5 py-2.5 text-sm tabular-nums outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.burstTime
                  ? 'var(--text-error)'
                  : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {errors.burstTime && (
              <p
                id="burst-time-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {errors.burstTime}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="priority-input"
              className="block text-xs font-semibold tracking-wider uppercase"
              style={{ color: 'var(--text-secondary)' }}
            >
              Priority (1 = High)
            </label>
            <input
              id="priority-input"
              name="priority"
              type="number"
              min="1"
              step="1"
              value={values.priority}
              onChange={handleChange('priority')}
              placeholder="e.g. 1"
              aria-invalid={Boolean(errors.priority)}
              aria-describedby={errors.priority ? 'priority-error' : undefined}
              className="theme-transition mt-2 w-full border px-3.5 py-2.5 text-sm tabular-nums outline-none"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: errors.priority
                  ? 'var(--text-error)'
                  : 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {errors.priority && (
              <p
                id="priority-error"
                role="alert"
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--text-error)' }}
              >
                {errors.priority}
              </p>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="theme-transition inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-on-accent)',
            }}
          >
            {isEditing ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Save Changes</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" />
                <span>Add Process</span>
              </>
            )}
          </button>

          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className="theme-transition inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              <X className="h-3.5 w-3.5" />
              <span>Cancel</span>
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
