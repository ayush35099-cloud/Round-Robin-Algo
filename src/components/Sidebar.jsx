import { Cpu, X } from 'lucide-react';
import { NAV_ITEMS } from '../utils/navigation';

/**
 * Responsive navigation sidebar for the Round Robin Scheduler dashboard.
 */
export default function Sidebar({ activeId, onSelect, isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/70 backdrop-blur-xs lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-zinc-800/80 bg-zinc-950 transition-transform duration-200 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-zinc-800/80 px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
              <Cpu className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-zinc-100">
                Round Robin
              </span>
              <span className="block text-[11px] font-medium text-zinc-500">
                Scheduler
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Primary">
          <p className="px-3 pb-2 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelect(item.id);
                  onClose();
                }}
                className={`group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-emerald-500/10 text-emerald-400 ring-1 ring-inset ring-emerald-500/25'
                    : 'text-zinc-400 hover:bg-zinc-900/80 hover:text-zinc-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive
                        ? 'text-emerald-400'
                        : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>

                {!item.isImplemented && (
                  <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                    Soon
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-zinc-800/80 p-4">
          <div className="rounded-lg border border-zinc-800/80 bg-zinc-900/50 px-3 py-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-zinc-300">
                Build Phase
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Phase 1
              </span>
            </div>
            <p className="mt-1 text-[11px] text-zinc-500">
              Application shell &amp; deployment foundation
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
