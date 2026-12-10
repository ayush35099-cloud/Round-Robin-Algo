import { ArrowRight, ArrowUpRight, Clock, Cpu, Layers, RotateCw } from 'lucide-react';
import { NAV_ITEMS } from '../utils/navigation';

const INTRODUCTION_TOPICS = [
  {
    index: '01',
    title: 'What CPU Scheduling Means',
    body: 'In multitasking operating systems, multiple ready processes contend for a single CPU core. The scheduler decides which process runs next to keep the processor utilized and responsive.',
  },
  {
    index: '02',
    title: 'What Round Robin Scheduling Is',
    body: 'Round Robin is a preemptive, fair scheduling algorithm designed for time-sharing systems. Every process receives an equal turn on the CPU in circular FIFO order without starvation.',
  },
  {
    index: '03',
    title: 'Why Time Quantum Matters',
    body: 'The time quantum sets the maximum slice a process may execute before preemption. Too small increases context-switch overhead; too large causes Round Robin to behave like First-Come, First-Served.',
  },
];

const ALGORITHM_STEPS = [
  {
    step: '01',
    label: 'Enqueue',
    title: 'Processes enter the ready queue',
    detail:
      'Arriving processes are placed at the tail of a circular first-in, first-out ready queue as they become runnable.',
    icon: Layers,
  },
  {
    step: '02',
    label: 'Dispatch',
    title: 'CPU allocates a fixed time quantum',
    detail:
      'The scheduler dispatches the front process for at most one time quantum (q) or until it finishes earlier.',
    icon: Clock,
  },
  {
    step: '03',
    label: 'Preempt',
    title: 'Incomplete processes return to the queue',
    detail:
      'If remaining burst time exceeds zero when the quantum expires, the process is preempted and appended to the tail.',
    icon: RotateCw,
  },
  {
    step: '04',
    label: 'Complete',
    title: 'Execution continues until all processes finish',
    detail:
      'The cycle repeats across remaining processes until the ready queue is empty and every process completes.',
    icon: Cpu,
  },
];

/**
 * Editorial dashboard homepage styled in Sandy White and Deep Olive.
 */
export default function Dashboard({ onNavigate }) {
  const moduleLinks = NAV_ITEMS.filter((item) => !item.isImplemented);

  return (
    <div className="space-y-14 pb-8">
      {/* Welcome Section */}
      <section
        className="border-b pb-10"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <p
          className="text-xs font-medium tracking-[0.2em] uppercase"
          style={{ color: 'var(--text-muted)' }}
        >
          Operating Systems · Preemptive Time-Sharing Simulator
        </p>

        <h1
          className="font-serif-heading mt-4 text-5xl font-semibold tracking-tight leading-[0.95] sm:text-6xl lg:text-7xl"
          style={{ color: 'var(--text-heading)' }}
        >
          CPU Scheduling,
          <br />
          <span className="italic font-medium">Reimagined.</span>
        </h1>

        <div className="mt-7 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <p
            className="max-w-xl text-sm leading-relaxed sm:text-base"
            style={{ color: 'var(--text-primary)' }}
          >
            Explore how Round Robin scheduling distributes CPU time fairly
            across competing processes.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('scheduler')}
            className="theme-transition inline-flex w-fit items-center gap-2.5 border px-5 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-accent)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-on-accent)',
            }}
          >
            <span>Explore Scheduler</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>

      {/* Project Introduction */}
      <section aria-labelledby="intro-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="intro-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Foundations
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Core concepts
          </span>
        </div>

        <div
          className="grid gap-8 border-t pt-8 md:grid-cols-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {INTRODUCTION_TOPICS.map((topic) => (
            <article key={topic.index} className="space-y-2.5">
              <span
                className="block text-xs font-semibold tracking-[0.2em]"
                style={{ color: 'var(--text-muted)' }}
              >
                {topic.index}
              </span>
              <h3
                className="font-serif-heading text-xl font-semibold"
                style={{ color: 'var(--text-heading)' }}
              >
                {topic.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {topic.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Algorithm Overview */}
      <section aria-labelledby="algorithm-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="algorithm-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Algorithm Cycle
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Four-stage execution loop
          </span>
        </div>

        <div
          className="grid border sm:grid-cols-2 lg:grid-cols-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          {ALGORITHM_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className={`flex flex-col justify-between p-6 ${
                  idx < ALGORITHM_STEPS.length - 1
                    ? 'border-b sm:border-b-0 lg:border-r'
                    : ''
                } ${idx < 2 ? 'sm:border-b lg:border-b-0' : ''} ${
                  idx % 2 === 0 ? 'sm:border-r' : 'lg:border-r-0'
                }`}
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[11px] font-semibold tracking-[0.18em] uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Step {item.step} · {item.label}
                    </span>
                    <Icon
                      className="h-4 w-4"
                      style={{ color: 'var(--text-heading)' }}
                    />
                  </div>

                  <h3
                    className="font-serif-heading mt-5 text-lg font-semibold leading-snug"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-2 text-xs leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Project Navigation */}
      <section aria-labelledby="modules-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="modules-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Simulator Modules
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Upcoming workspace views
          </span>
        </div>

        <div
          className="divide-y border-t border-b"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {moduleLinks.map((module) => {
            const Icon = module.icon;
            return (
              <button
                key={module.id}
                type="button"
                onClick={() => onNavigate(module.id)}
                className="theme-transition group flex w-full items-center justify-between gap-4 py-4 px-2 text-left cursor-pointer hover:px-3"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex min-w-0 items-start gap-4 sm:items-center">
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0"
                    style={{ color: 'var(--text-heading)' }}
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-3">
                      <span
                        className="text-sm font-semibold tracking-tight"
                        style={{ color: 'var(--text-heading)' }}
                      >
                        {module.label}
                      </span>
                      <span
                        className="border px-1.5 py-0.5 text-[10px] font-medium tracking-wider uppercase"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {module.phaseLabel}
                      </span>
                    </div>
                    <p
                      className="mt-0.5 truncate text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {module.description}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: 'var(--text-heading)' }}
                />
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
