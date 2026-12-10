import { ArrowRight, ArrowUpRight, Clock, Cpu, Layers, RotateCw } from 'lucide-react';
import { NAV_ITEMS } from '../utils/navigation';

const INTRODUCTION_TOPICS = [
  {
    index: '01',
    title: 'What CPU Scheduling Is',
    body: 'In multitasking operating systems, multiple runnable processes contend for CPU execution. Scheduling algorithms decide which ready process runs next to maximize responsiveness and processor utilization.',
  },
  {
    index: '02',
    title: 'Why Algorithms Are Needed',
    body: 'Without fair scheduling, long CPU-bound tasks can monopolize the processor and starve shorter interactive work. Comparing FCFS, SJF, Priority, and Round Robin reveals these trade-offs directly.',
  },
  {
    index: '03',
    title: 'What This Simulator Offers',
    body: 'Define custom processes with arrival, burst, and priority values, execute Round Robin with configurable time quanta, inspect Gantt timelines, play back execution, and compare all four algorithms.',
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

const WORKFLOW_STEPS = [
  'Add processes with unique IDs, Arrival Time, Burst Time, and Priority in Process Manager.',
  'Configure the Round Robin Time Quantum (q) in Scheduler.',
  'Run the Round Robin simulation to generate the execution timeline.',
  'Inspect proportional execution blocks and CPU idle intervals in Gantt Chart.',
  'Analyze Completion, Turnaround, Waiting Time, CPU Utilization, and Throughput.',
  'Use Playback Controls (Play, Pause, Step, Speed) to watch live process state transitions.',
  'Compare FCFS, non-preemptive SJF, non-preemptive Priority, and Round Robin side by side.',
];

const SUPPORTED_ALGORITHMS = [
  {
    name: 'FCFS (First Come First Served)',
    rule: 'Non-preemptive · Arrival Order',
    detail: 'Executes processes strictly in order of arrival until completion.',
  },
  {
    name: 'SJF (Shortest Job First)',
    rule: 'Non-preemptive · Shortest Burst',
    detail: 'Selects the arrived process with the smallest CPU burst time.',
  },
  {
    name: 'Priority Scheduling',
    rule: 'Non-preemptive · 1 = Highest',
    detail: 'Selects the arrived process with the smallest priority number.',
  },
  {
    name: 'Round Robin (RR)',
    rule: 'Preemptive · Circular FIFO Queue',
    detail: 'Allocates a configurable time quantum per turn for fair time sharing.',
  },
];

const OS_GLOSSARY = [
  {
    term: 'CPU Scheduling',
    meaning: 'Selecting which ready process receives the CPU next.',
  },
  {
    term: 'Ready Queue',
    meaning: 'Queue of arrived processes waiting for CPU execution.',
  },
  {
    term: 'Arrival Time (AT)',
    meaning: 'Timestamp when a process enters the ready queue.',
  },
  {
    term: 'Burst Time (BT)',
    meaning: 'Total CPU time required by a process to complete.',
  },
  {
    term: 'Completion Time (CT)',
    meaning: 'Timestamp when a process finishes its final CPU unit.',
  },
  {
    term: 'Turnaround Time (TAT)',
    meaning: 'Total elapsed time from arrival to completion (CT − AT).',
  },
  {
    term: 'Waiting Time (WT)',
    meaning: 'Time spent waiting in the ready queue (TAT − BT).',
  },
  {
    term: 'Time Quantum (q)',
    meaning: 'Maximum continuous CPU slice granted per turn in Round Robin.',
  },
  {
    term: 'Context Switching',
    meaning: 'Switching CPU execution from one process to another.',
  },
  {
    term: 'CPU Idle Time',
    meaning: 'Intervals when no arrived process is ready to execute.',
  },
];

/**
 * Editorial dashboard homepage for Round Robin CPU Scheduling Simulator.
 */
export default function Dashboard({ onNavigate }) {
  const moduleLinks = NAV_ITEMS.filter((item) => item.id !== 'dashboard');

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
          Round Robin CPU Scheduling Simulator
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
            An interactive CPU scheduling simulator and algorithm comparison
            platform. Explore how Round Robin distributes CPU time fairly across
            competing processes.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('process-manager')}
              className="theme-transition inline-flex w-fit items-center gap-2 border px-4 py-2.5 text-xs font-semibold tracking-widest uppercase cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-heading)',
              }}
            >
              <span>Manage Processes</span>
            </button>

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
            Round Robin Cycle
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

      {/* Supported Algorithms & Workflow */}
      <section
        aria-label="Supported Algorithms and Simulator Workflow"
        className="grid gap-8 lg:grid-cols-2"
      >
        <div
          className="border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h2
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Supported Algorithms
          </h2>
          <div
            className="mt-4 divide-y border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {SUPPORTED_ALGORITHMS.map((algo) => (
              <div
                key={algo.name}
                className="py-3.5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3
                    className="text-sm font-semibold"
                    style={{ color: 'var(--text-heading)' }}
                  >
                    {algo.name}
                  </h3>
                  <span
                    className="text-[11px] font-medium uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {algo.rule}
                  </span>
                </div>
                <p
                  className="mt-1 text-xs leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {algo.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="border p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <h2
            className="font-serif-heading text-2xl font-semibold tracking-tight"
            style={{ color: 'var(--text-heading)' }}
          >
            Simulator Workflow
          </h2>
          <ol
            className="mt-4 divide-y border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {WORKFLOW_STEPS.map((stepText, index) => (
              <li
                key={stepText}
                className="flex items-start gap-3 py-3 text-xs leading-relaxed"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <span
                  className="font-semibold tabular-nums"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span style={{ color: 'var(--text-primary)' }}>{stepText}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Operating Systems Terminology */}
      <section aria-labelledby="glossary-heading">
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <h2
            id="glossary-heading"
            className="font-serif-heading text-2xl font-semibold tracking-tight sm:text-3xl"
            style={{ color: 'var(--text-heading)' }}
          >
            Operating Systems Terminology
          </h2>
          <span
            className="text-xs font-medium tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            Key definitions
          </span>
        </div>

        <dl
          className="grid gap-x-8 gap-y-4 border-t border-b py-6 sm:grid-cols-2"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          {OS_GLOSSARY.map((entry) => (
            <div key={entry.term} className="space-y-0.5">
              <dt
                className="text-xs font-semibold uppercase tracking-wider"
                style={{ color: 'var(--text-heading)' }}
              >
                {entry.term}
              </dt>
              <dd className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {entry.meaning}
              </dd>
            </div>
          ))}
        </dl>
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
            Active workspace views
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
