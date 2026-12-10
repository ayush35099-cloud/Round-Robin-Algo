import { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

/**
 * Primary shell coordinating responsive sidebar, header, and main content area.
 */
export default function DashboardLayout({
  activeId,
  activeTitle,
  onSelect,
  theme,
  onToggleTheme,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);

  return (
    <div
      className="theme-transition flex min-h-screen"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        color: 'var(--text-primary)',
      }}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase"
        style={{
          backgroundColor: 'var(--bg-accent)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-on-accent)',
        }}
      >
        Skip to main content
      </a>

      <Sidebar
        activeId={activeId}
        onSelect={onSelect}
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        collapsed={desktopCollapsed}
        onToggleCollapse={() => setDesktopCollapsed((prev) => !prev)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          title={activeTitle}
          onMenuClick={() => setMobileOpen(true)}
          theme={theme}
          onToggleTheme={onToggleTheme}
        />
        <main
          id="main-content"
          tabIndex={-1}
          className="flex-1 px-4 py-8 outline-none sm:px-6 lg:px-10 lg:py-10"
        >
          <div className="mx-auto max-w-5xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
