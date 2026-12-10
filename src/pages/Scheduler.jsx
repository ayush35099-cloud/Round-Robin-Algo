import { Cpu } from 'lucide-react';
import PlaceholderPage from '../components/common/PlaceholderPage';

export default function Scheduler({ onBack }) {
  return (
    <PlaceholderPage
      icon={Cpu}
      title="Scheduler"
      phaseLabel="Phase 4"
      summary="Configure the Time Quantum and execute the preemptive Round Robin scheduling engine across your defined ready queue."
      scopeNote="This workspace is reserved for Phase 4. Scheduling execution and quantum controls are not yet active."
      onBack={onBack}
    />
  );
}
