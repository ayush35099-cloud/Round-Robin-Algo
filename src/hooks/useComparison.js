import { useCallback, useMemo, useState } from 'react';
import { runAlgorithmComparison } from '../utils/algorithmComparison';
import {
  validateProcessesForScheduling,
  validateTimeQuantum,
} from '../utils/schedulingHelpers';

/**
 * Manages shared comparison state across FCFS, SJF, Priority, and Round Robin.
 * Automatically invalidates stale results if processes (including priority) or quantum change.
 */
export function useComparison(processes) {
  const [timeQuantumInput, setTimeQuantumInput] = useState('2');
  const [quantumError, setQuantumError] = useState(null);
  const [comparisonError, setComparisonError] = useState(null);
  const [record, setRecord] = useState(null);

  const currentSignature = useMemo(
    () => JSON.stringify({ processes, timeQuantumInput }),
    [processes, timeQuantumInput],
  );

  const comparison =
    record && record.signature === currentSignature ? record.data : null;

  const updateTimeQuantum = useCallback((value) => {
    setTimeQuantumInput(value);
    setQuantumError(null);
    setComparisonError(null);
  }, []);

  const runComparison = useCallback(() => {
    const processCheck = validateProcessesForScheduling(processes);
    if (!processCheck.isValid) {
      setComparisonError(processCheck.error);
      setRecord(null);
      return false;
    }

    const quantumCheck = validateTimeQuantum(timeQuantumInput);
    if (!quantumCheck.isValid) {
      setQuantumError(quantumCheck.error);
      setComparisonError(null);
      setRecord(null);
      return false;
    }

    try {
      const data = runAlgorithmComparison(processes, quantumCheck.value);
      setQuantumError(null);
      setComparisonError(null);
      setRecord({ data, signature: currentSignature });
      return true;
    } catch (error) {
      setComparisonError(error.message || 'Unable to run comparison.');
      setRecord(null);
      return false;
    }
  }, [currentSignature, processes, timeQuantumInput]);

  const clearComparison = useCallback(() => {
    setRecord(null);
    setQuantumError(null);
    setComparisonError(null);
  }, []);

  return {
    timeQuantumInput,
    quantumError,
    comparisonError,
    comparison,
    updateTimeQuantum,
    runComparison,
    clearComparison,
  };
}
