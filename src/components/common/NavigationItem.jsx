/**
 * Single navigation link inside the editorial sidebar.
 */
export default function NavigationItem({
  item,
  isActive,
  collapsed = false,
  onClick,
}) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? item.label : undefined}
      aria-current={isActive ? 'page' : undefined}
      className="theme-transition group relative flex w-full items-center justify-between px-3 py-2.5 text-left text-sm cursor-pointer"
      style={{
        backgroundColor: isActive ? 'var(--bg-accent)' : 'transparent',
        color: isActive ? 'var(--text-on-accent)' : 'var(--text-secondary)',
      }}
    >
      <span
        className="absolute inset-y-1.5 left-0 w-0.5 transition-opacity"
        style={{
          backgroundColor: 'var(--accent-highlight)',
          opacity: isActive ? 1 : 0,
        }}
        aria-hidden="true"
      />

      <span className="flex min-w-0 items-center gap-3">
        <Icon
          className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
          style={{
            color: isActive ? 'var(--text-on-accent)' : 'var(--text-muted)',
          }}
        />
        {!collapsed && (
          <span className="truncate font-medium tracking-tight">
            {item.label}
          </span>
        )}
      </span>

      {!collapsed && !item.isImplemented && (
        <span
          className="ml-2 shrink-0 border px-1.5 py-0.5 text-[10px] font-medium tracking-wider uppercase"
          style={{
            borderColor: isActive
              ? 'rgba(255, 240, 220, 0.35)'
              : 'var(--border-subtle)',
            color: isActive ? 'var(--text-on-accent)' : 'var(--text-muted)',
          }}
        >
          {item.phaseLabel}
        </span>
      )}
    </button>
  );
}
