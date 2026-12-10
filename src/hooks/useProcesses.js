import { useCallback, useEffect, useRef, useState } from 'react';
import {
  clearStoredProcesses,
  loadProcesses,
  saveProcesses,
} from '../utils/processStorage';

/**
 * Manages the list of CPU processes with automatic localStorage persistence.
 */
export function useProcesses() {
  const [processes, setProcesses] = useState(() => loadProcesses());
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (processes.length === 0) {
      clearStoredProcesses();
    } else {
      saveProcesses(processes);
    }
  }, [processes]);

  const addProcess = useCallback((process) => {
    setProcesses((prev) => [...prev, process]);
  }, []);

  const updateProcess = useCallback((originalId, updatedProcess) => {
    setProcesses((prev) =>
      prev.map((proc) => (proc.id === originalId ? updatedProcess : proc)),
    );
  }, []);

  const deleteProcess = useCallback((id) => {
    setProcesses((prev) => prev.filter((proc) => proc.id !== id));
  }, []);

  const clearProcesses = useCallback(() => {
    setProcesses([]);
  }, []);

  return {
    processes,
    addProcess,
    updateProcess,
    deleteProcess,
    clearProcesses,
  };
}
