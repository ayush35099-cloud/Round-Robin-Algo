import { useCallback, useState } from 'react';
import { runRoundRobin } from '../algorithms/roundRobin';
import {
  validateProcessesForScheduling,
  validateTimeQuantum,
} from '../utils/schedulingHelpers';

/**
 * Manages Round Robin simulation state, quantum validation, and results.
 */
export function useScheduler(processes) {
  const [timeQuantumInput, setTimeQuantumInput] = useState('2');
  const [quantumError, setQuantumError] = useState(null);
  const [simulationError, setSimulationError] = useState(null);
  const [result, setResult] = useState(null);

  const updateTimeQuantum = useCallback((value) => {
    setTimeQuantumInput(value);
    setQuantumError(null);
    setSimulationError(null);
  }, []);

  const runSimulation = useCallback(() => {
    const processCheck = validateProcessesForScheduling(processes);
    if (!processCheck.isValid) {
      setSimulationError(processCheck.error);
      setResult(null);
      return false;
    }

    const quantumCheck = validateTimeQuantum(timeQuantumInput);
    if (!quantumCheck.isValid) {
      setQuantumError(quantumCheck.error);
      setSimulationError(null);
      setResult(null);
      return false;
    }

    try {
      const output = runRoundRobin(processes, quantumCheck.value);
      setQuantumError(null);
      setSimulationError(null);
      setResult(output);
      return true;
    } catch (error) {
      setSimulationError(error.message || 'Unable to run simulation.');
      setResult(null);
      return false;
    }
  }, [processes, timeQuantumInput]);

  const resetResults = useCallback(() => {
    setResult(null);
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
