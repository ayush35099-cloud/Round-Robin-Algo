import { useCallback, useMemo, useState } from 'react';
import { runRoundRobin } from '../algorithms/roundRobin';
import {
  validateProcessesForScheduling,
  validateTimeQuantum,
} from '../utils/schedulingHelpers';

/**
 * Manages Round Robin simulation state, quantum validation, and results.
 * Automatically invalidates stale results if processes or time quantum change.
 */
export function useScheduler(processes) {
  const [timeQuantumInput, setTimeQuantumInput] = useState('2');
  const [quantumError, setQuantumError] = useState(null);
  const [simulationError, setSimulationError] = useState(null);
  const [simulationRecord, setSimulationRecord] = useState(null);

  const currentSignature = useMemo(
    () => JSON.stringify({ processes, timeQuantumInput }),
    [processes, timeQuantumInput],
  );

  const result =
    simulationRecord && simulationRecord.signature === currentSignature
      ? simulationRecord.output
      : null;

  const updateTimeQuantum = useCallback((value) => {
    setTimeQuantumInput(value);
    setQuantumError(null);
    setSimulationError(null);
  }, []);

  const runSimulation = useCallback(() => {
    const processCheck = validateProcessesForScheduling(processes);
    if (!processCheck.isValid) {
      setSimulationError(processCheck.error);
      setSimulationRecord(null);
      return false;
    }

    const quantumCheck = validateTimeQuantum(timeQuantumInput);
    if (!quantumCheck.isValid) {
      setQuantumError(quantumCheck.error);
      setSimulationError(null);
      setSimulationRecord(null);
      return false;
    }

    try {
      const output = runRoundRobin(processes, quantumCheck.value);
      setQuantumError(null);
      setSimulationError(null);
      setSimulationRecord({
        output,
        signature: currentSignature,
      });
      return true;
    } catch (error) {
      setSimulationError(error.message || 'Unable to run simulation.');
      setSimulationRecord(null);
      return false;
    }
  }, [currentSignature, processes, timeQuantumInput]);

  const resetResults = useCallback(() => {
    setSimulationRecord(null);
    setQuantumError(null);
    setSimulationError(null);
  }, []);

  return {
    timeQuantumInput,
    quantumError,
    simulationError,
    result,
    updateTimeQuantum,
    runSimulation,
    resetResults,
  };
}
