import { useState } from 'react';
import ErrorBoundary from './components/common/ErrorBoundary';
import DashboardLayout from './components/layout/DashboardLayout';
import { useComparison } from './hooks/useComparison';
import { useProcesses } from './hooks/useProcesses';
import { useScheduler } from './hooks/useScheduler';
import { useTheme } from './hooks/useTheme';
import AlgorithmComparison from './pages/AlgorithmComparison';
import Dashboard from './pages/Dashboard';
import GanttChart from './pages/GanttChart';
import PerformanceAnalysis from './pages/PerformanceAnalysis';
import ProcessManager from './pages/ProcessManager';
import Scheduler from './pages/Scheduler';
import { NAV_ITEMS } from './utils/navigation';

export default function App() {
  const [activeId, setActiveId] = useState('dashboard');
  const { theme, toggleTheme } = useTheme();
  const processState = useProcesses();
  const schedulerState = useScheduler(processState.processes);
  const comparisonState = useComparison(processState.processes);

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  const renderPage = () => {
    switch (activeItem.id) {
      case 'process-manager':
        return (
          <ProcessManager
            processState={processState}
            onNavigate={setActiveId}
          />
        );
      case 'scheduler':
        return (
          <Scheduler
            processes={processState.processes}
            schedulerState={schedulerState}
            onNavigate={setActiveId}
          />
        );
      case 'gantt-chart':
        return (
          <GanttChart
            result={schedulerState.result}
            onNavigate={setActiveId}
          />
        );
      case 'performance-analysis':
        return (
          <PerformanceAnalysis
            result={schedulerState.result}
            onNavigate={setActiveId}
          />
        );
      case 'algorithm-comparison':
        return (
          <AlgorithmComparison
            processes={processState.processes}
            comparisonState={comparisonState}
            onNavigate={setActiveId}
          />
        );
      default:
        return <Dashboard onNavigate={setActiveId} />;
    }
  };

  return (
    <ErrorBoundary onReset={() => setActiveId('dashboard')}>
      <DashboardLayout
        activeId={activeItem.id}
        activeTitle={activeItem.label}
        onSelect={setActiveId}
        theme={theme}
        onToggleTheme={toggleTheme}
      >
        {renderPage()}
      </DashboardLayout>
    </ErrorBoundary>
  );
}
