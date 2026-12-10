/**
 * Editorial brand mark for Round Robin Scheduler.
 */
export default function Logo({ collapsed = false }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="flex h-9 w-9 shrink-0 items-center justify-center border"
        style={{
          backgroundColor: 'var(--bg-accent)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-on-accent)',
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
            className="font-display block text-base font-semibold tracking-wider uppercase"
            style={{ color: 'var(--text-primary)' }}
          >
            Round Robin
          </span>
          <span
            className="font-serif-accent mt-0.5 block text-xs italic tracking-wide"
            style={{ color: 'var(--text-muted)' }}
          >
            CPU Scheduler
          </span>
        </div>
      )}
    </div>
  );
}
