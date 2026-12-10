import { ChevronRight, Menu } from 'lucide-react';
import ThemeToggle from '../common/ThemeToggle';

/**
 * Compact top header with breadcrumb navigation, title, and theme toggle.
 */
export default function Header({ title, onMenuClick, theme, onToggleTheme }) {
  return (
    <header
      className="theme-transition sticky top-0 z-20 flex h-16 items-center justify-between border-b px-4 sm:px-6 lg:px-10"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="border p-2 lg:hidden cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-heading)',
          }}
          aria-label="Open navigation menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="min-w-0">
          <nav
            aria-label="Breadcrumb"
            className="hidden items-center gap-1.5 text-[11px] tracking-wider uppercase sm:flex"
            style={{ color: 'var(--text-muted)' }}
          >
            <span>Round Robin Scheduler</span>
            <ChevronRight className="h-3 w-3" />
            <span
              className="font-medium"
              style={{ color: 'var(--text-heading)' }}
            >
              {title}
            </span>
          </nav>
          <h1
            className="font-serif-heading truncate text-xl font-semibold sm:hidden"
            style={{ color: 'var(--text-heading)' }}
          >
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span
          className="hidden border px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase md:inline-flex"
          style={{
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          OS Simulator
        </span>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
