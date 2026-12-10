import { BarChart3 } from 'lucide-react';
import PlaceholderPage from '../components/common/PlaceholderPage';

export default function PerformanceAnalysis({ onBack }) {
  return (
    <PlaceholderPage
      icon={BarChart3}
      title="Performance Analysis"
      phaseLabel="Phase 6"
      summary="Inspect per-process and average Waiting Time, Turnaround Time, and comparative results across different Time Quantum values."
      scopeNote="This workspace is reserved for Phase 6. Quantitative metrics and quantum comparison views are not yet active."
      onBack={onBack}
    />
  );
}
