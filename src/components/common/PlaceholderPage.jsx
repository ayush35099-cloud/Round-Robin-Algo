import { ArrowLeft, Clock } from 'lucide-react';

/**
 * Editorial placeholder layout used by modules scheduled for future phases.
 */
export default function PlaceholderPage({
  icon: Icon,
  title,
  phaseLabel,
  summary,
  scopeNote,
  onBack,
}) {
  return (
    <div className="py-4">
      <div
        className="border p-8 sm:p-12"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-xl">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center border"
              style={{
                backgroundColor: 'var(--bg-accent)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-on-accent)',
              }}
            >
              <Icon className="h-5 w-5" />
            </div>

            <span
              className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              <Clock className="h-3 w-3" />
              <span>Scheduled · {phaseLabel}</span>
            </span>
          </div>

          <h1
            className="font-serif-heading mt-6 text-4xl font-semibold tracking-tight sm:text-5xl"
            style={{ color: 'var(--text-heading)' }}
          >
            {title}
          </h1>

          <p
            className="mt-4 text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            {summary}
          </p>

          <p
            className="font-serif-heading mt-5 border-l-2 pl-4 text-base italic"
            style={{
              borderColor: 'var(--border-strong)',
              color: 'var(--text-muted)',
            }}
          >
            {scopeNote}
          </p>

          <button
            type="button"
            onClick={onBack}
            className="theme-transition mt-8 inline-flex items-center gap-2 border px-5 py-2.5 text-xs font-semibold tracking-wider uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-on-accent)',
            }}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Dashboard</span>
          </button>
        </div>
      </div>
    </div>
  );
}
