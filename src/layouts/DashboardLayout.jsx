import { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';

/**
 * Main application layout with responsive sidebar and header.
 */
export default function DashboardLayout({
  activeId,
  activeTitle,
  onSelect,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <Sidebar
        activeId={activeId}
        onSelect={onSelect}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={activeTitle}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
