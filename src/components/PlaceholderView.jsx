import { ArrowLeft, Clock } from 'lucide-react';

/**
 * Placeholder view for navigation sections scheduled for future development phases.
 */
export default function PlaceholderView({ item, onBack }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-zinc-800/80 bg-zinc-900/40 p-8">
      <div className="max-w-lg">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
          <Icon className="h-5 w-5" />
        </div>

        <div className="mt-4 inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs font-medium text-zinc-400">
          <Clock className="h-3.5 w-3.5 text-emerald-400" />
          <span>Scheduled for a future phase</span>
        </div>

        <h2 className="mt-3 text-xl font-semibold tracking-tight text-zinc-100">
          {item.label}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {item.description}
        </p>
        <p className="mt-3 text-xs text-zinc-500">
          Phase 1 covers the foundational application shell and deployment
          setup only.
        </p>

        <button
          type="button"
          onClick={onBack}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/40 hover:bg-zinc-800 hover:text-emerald-300"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Return to Dashboard</span>
        </button>
      </div>
    </div>
  );
}
