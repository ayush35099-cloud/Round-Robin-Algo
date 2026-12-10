import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { NAV_ITEMS } from '../../utils/navigation';
import Logo from '../common/Logo';
import NavigationItem from '../common/NavigationItem';

/**
 * Deep Olive editorial sidebar with desktop collapse support and mobile drawer.
 */
export default function Sidebar({
  activeId,
  onSelect,
  isOpen,
  onClose,
  collapsed,
  onToggleCollapse,
}) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/45 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`theme-transition fixed inset-y-0 left-0 z-40 flex flex-col border-r lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } ${collapsed ? 'lg:w-20' : 'w-72'}`}
        style={{
          backgroundColor: 'var(--bg-sidebar)',
          borderColor: 'var(--border-sidebar)',
          color: 'var(--text-sidebar)',
        }}
      >
        <div
          className="flex h-16 items-center justify-between border-b px-4"
          style={{ borderColor: 'var(--border-sidebar)' }}
        >
          <Logo collapsed={collapsed} />

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 lg:hidden cursor-pointer"
            style={{ color: 'var(--text-sidebar-muted)' }}
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden p-1.5 lg:inline-flex cursor-pointer"
            style={{ color: 'var(--text-sidebar-muted)' }}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5" aria-label="Primary">
          {!collapsed && (
            <p
              className="px-3 pb-2 text-[10px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: 'var(--text-sidebar-muted)' }}
            >
              Architecture
            </p>
          )}
          {NAV_ITEMS.map((item) => (
            <NavigationItem
              key={item.id}
              item={item}
              isActive={activeId === item.id}
              collapsed={collapsed}
              onClick={() => {
                onSelect(item.id);
                onClose();
              }}
            />
          ))}
        </nav>

        <div
          className="border-t p-4"
          style={{ borderColor: 'var(--border-sidebar)' }}
        >
          {collapsed ? (
            <div
              className="text-center font-serif-heading text-sm font-semibold"
              style={{ color: 'var(--text-sidebar-muted)' }}
            >
              P2
            </div>
          ) : (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span
                  className="font-medium tracking-wider uppercase"
                  style={{ color: 'var(--text-sidebar-muted)' }}
                >
                  Release
                </span>
                <span
                  className="font-semibold tracking-wide uppercase"
                  style={{ color: 'var(--text-sidebar)' }}
                >
                  Phase 02
                </span>
              </div>
              <p
                className="font-serif-heading text-sm italic"
                style={{ color: 'var(--text-sidebar-muted)' }}
              >
                Editorial Design System &amp; Layout
              </p>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
