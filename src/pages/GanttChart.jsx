import { Activity } from 'lucide-react';
import PlaceholderPage from '../components/common/PlaceholderPage';

export default function GanttChart({ onBack }) {
  return (
    <PlaceholderPage
      icon={Activity}
      title="Gantt Chart"
      phaseLabel="Phase 5"
      summary="Visualize chronological CPU allocation slices, preemption boundaries, and idle intervals on an interactive timeline."
      scopeNote="This workspace is reserved for Phase 5. Timeline rendering will be connected once the scheduling engine is implemented."
      onBack={onBack}
    />
  );
}
