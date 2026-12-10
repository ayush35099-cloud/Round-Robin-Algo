import { useState } from 'react';
import PlaceholderView from './components/PlaceholderView';
import DashboardLayout from './layouts/DashboardLayout';
import Dashboard from './pages/Dashboard';
import { NAV_ITEMS } from './utils/navigation';

export default function App() {
  const [activeId, setActiveId] = useState('dashboard');

  const activeItem =
    NAV_ITEMS.find((item) => item.id === activeId) ?? NAV_ITEMS[0];

  return (
    <DashboardLayout
      activeId={activeItem.id}
      activeTitle={activeItem.label}
      onSelect={setActiveId}
    >
      {activeItem.id === 'dashboard' ? (
        <Dashboard onNavigate={setActiveId} />
      ) : (
        <PlaceholderView
          item={activeItem}
          onBack={() => setActiveId('dashboard')}
        />
      )}
    </DashboardLayout>
  );
}
