/**
 * Validates process form input and returns normalized values or field-level errors.
 * Priority is optional for backward compatibility and defaults to 1 (highest).
 */
export function validateProcessInput(
  { id, arrivalTime, burstTime, priority },
  existingProcesses = [],
  editingId = null,
) {
  const errors = {};
  const trimmedId = typeof id === 'string' ? id.trim() : '';

  if (!trimmedId) {
    errors.id = 'Process ID is required.';
  } else {
    const duplicate = existingProcesses.some(
      (proc) =>
        proc.id.toLowerCase() === trimmedId.toLowerCase() &&
        (editingId === null || proc.id.toLowerCase() !== editingId.toLowerCase()),
    );
    if (duplicate) {
      errors.id = `Process ID "${trimmedId}" already exists.`;
    }
  }

  const arrivalRaw = String(arrivalTime ?? '').trim();
  const parsedArrival = Number(arrivalRaw);
  if (arrivalRaw === '') {
    errors.arrivalTime = 'Arrival Time is required.';
  } else if (!Number.isFinite(parsedArrival) || parsedArrival < 0) {
    errors.arrivalTime = 'Arrival Time must be a non-negative number (0 or more).';
  }

  const burstRaw = String(burstTime ?? '').trim();
  const parsedBurst = Number(burstRaw);
  if (burstRaw === '') {
    errors.burstTime = 'Burst Time is required.';
  } else if (!Number.isFinite(parsedBurst) || parsedBurst <= 0) {
    errors.burstTime = 'Burst Time must be a positive number greater than 0.';
  }

  let parsedPriority = 1;
  if (priority !== undefined && String(priority).trim() !== '') {
    const rawPriority = Number(String(priority).trim());
    if (!Number.isInteger(rawPriority) || rawPriority < 1) {
      errors.priority = 'Priority must be a positive integer (1 = highest).';
    } else {
      parsedPriority = rawPriority;
    }
  }

  const isValid = Object.keys(errors).length === 0;

  return {
    isValid,
    errors,
    normalized: isValid
      ? {
          id: trimmedId,
          arrivalTime: parsedArrival,
          burstTime: parsedBurst,
          priority: parsedPriority,
        }
      : null,
  };
}
