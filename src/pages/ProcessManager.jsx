import { ListChecks } from 'lucide-react';
import PlaceholderPage from '../components/common/PlaceholderPage';

export default function ProcessManager({ onBack }) {
  return (
    <PlaceholderPage
      icon={ListChecks}
      title="Process Manager"
      phaseLabel="Phase 3"
      summary="Create, edit, and organize CPU processes with explicit Arrival Time and Burst Time parameters before running a simulation."
      scopeNote="This workspace is reserved for Phase 3. Interactive process tables and validation controls are not yet active."
      onBack={onBack}
    />
  );
}
