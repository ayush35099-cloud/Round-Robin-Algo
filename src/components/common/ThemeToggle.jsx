import { Moon, Sun } from 'lucide-react';

/**
 * Header control for toggling between Light (Sandy White) and Dark (Dark Olive) themes.
 */
export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      className="theme-transition inline-flex items-center gap-2 border px-3 py-1.5 text-xs font-medium tracking-wide uppercase cursor-pointer"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
    >
      {isDark ? (
        <>
          <Sun className="h-3.5 w-3.5" style={{ color: 'var(--text-muted)' }} />
          <span className="hidden sm:inline">Sandy</span>
        </>
      ) : (
        <>
          <Moon className="h-3.5 w-3.5" style={{ color: 'var(--text-heading)' }} />
          <span className="hidden sm:inline">Olive</span>
        </>
      )}
    </button>
  );
}
