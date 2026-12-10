/**
 * Editorial brand mark for Round Robin Scheduler inside the Deep Olive sidebar.
 */
export default function Logo({ collapsed = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center border"
        style={{
          backgroundColor: 'var(--bg-sidebar-active)',
          borderColor: 'var(--border-sidebar)',
          color: 'var(--text-sidebar)',
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
        >
          <circle cx="12" cy="12" r="7.5" strokeDasharray="30 9" />
          <path d="M12 7.5V12L15 13.75" strokeLinecap="square" />
        </svg>
      </div>

      {!collapsed && (
        <div className="min-w-0 leading-none">
          <span
            className="font-serif-heading block text-lg font-semibold tracking-wide"
            style={{ color: 'var(--text-sidebar)' }}
          >
            Round Robin
          </span>
          <span
            className="mt-0.5 block text-[10px] font-medium tracking-[0.18em] uppercase"
            style={{ color: 'var(--text-sidebar-muted)' }}
          >
            CPU Scheduler
          </span>
        </div>
      )}
    </div>
  );
}
