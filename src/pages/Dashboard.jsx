import { BookOpen, Cpu, Layers, Terminal } from 'lucide-react';
import { NAV_ITEMS } from '../utils/navigation';

/**
 * Phase 1 landing dashboard presenting project purpose and architecture overview.
 */
export default function Dashboard({ onNavigate }) {
  const upcomingModules = NAV_ITEMS.filter((item) => !item.isImplemented);

  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6 sm:p-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
          <Cpu className="h-3.5 w-3.5" />
          <span>Operating Systems · CPU Scheduling</span>
        </div>

        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
          Round Robin CPU Scheduling Simulator
        </h2>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          An interactive web-based simulator designed for Operating Systems
          study. This application will model preemptive Round Robin CPU
          scheduling—allowing you to define processes, adjust time quantum
          values, inspect Gantt chart execution, and analyze turnaround and
          waiting times.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5">
            Status: <strong className="text-zinc-200">Phase 1 Foundation</strong>
          </span>
          <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5">
            Runtime: <strong className="text-zinc-200">Client-Side SPA</strong>
          </span>
          <span className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5">
            Deployment: <strong className="text-zinc-200">GitHub Pages</strong>
          </span>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
            <BookOpen className="h-4 w-4" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-zinc-100">
            Academic Purpose
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Demonstrates time-sharing CPU allocation, ready queue rotation, and
            how time quantum selection impacts context switching and latency.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
            <Layers className="h-4 w-4" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-zinc-100">
            Frontend Architecture
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Built with React, Vite, Tailwind CSS, and Lucide React using a
            modular layout prepared for incremental phase-by-phase delivery.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-emerald-400">
            <Terminal className="h-4 w-4" />
          </div>
          <h3 className="mt-4 text-sm font-semibold text-zinc-100">
            Current Scope
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
            Phase 1 establishes the project structure, responsive dashboard
            shell, and automated GitHub Pages deployment pipeline.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Planned Simulator Modules
            </h3>
            <p className="mt-0.5 text-xs text-zinc-400">
              Placeholder workspace sections to be implemented in upcoming
              phases.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {upcomingModules.map((module) => {
            const Icon = module.icon;
            return (
              <button
                key={module.id}
                type="button"
                onClick={() => onNavigate(module.id)}
                className="flex items-start gap-3 rounded-lg border border-zinc-800/80 bg-zinc-950/70 p-4 text-left transition-colors hover:border-emerald-500/40 hover:bg-zinc-900/80"
              >
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 text-zinc-400">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium text-zinc-200">
                      {module.label}
                    </span>
                    <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] font-medium text-zinc-500">
                      Planned
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {module.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
