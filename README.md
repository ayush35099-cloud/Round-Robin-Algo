# Round Robin CPU Scheduling Simulator

An interactive, client-side Operating Systems web application built to simulate and explore the preemptive **Round Robin (RR)** CPU scheduling algorithm.

- **GitHub Repository:** https://github.com/ayush35099-cloud/Round-Robin-Algo
- **Live Website:** https://ayush35099-cloud.github.io/Round-Robin-Algo/
- **Technology Stack:** React 19, Vite 8, JavaScript (ES Modules), Tailwind CSS v4, Lucide React, Node.js Test Runner, GitHub Actions, GitHub Pages
- **Current Development Status:** **Phase 9 – Testing, Optimization & Reliability (Completed)**

---

## About the Project

### What is CPU Scheduling?
In multitasking operating systems, multiple runnable processes compete for CPU execution time. **CPU scheduling** is the mechanism by which the operating system selects which ready process receives the processor next, balancing responsiveness, fairness, and CPU utilization.

### What is Round Robin Scheduling?
**Round Robin (RR)** is a preemptive scheduling algorithm designed for time-sharing environments. Instead of allowing a single process to run to completion while others wait indefinitely, every ready process is granted a fixed, equal slice of CPU time in circular First-In, First-Out (FIFO) order.

### Why is a Time Quantum Required?
The **Time Quantum (`q`)** defines the maximum duration a process may run before the scheduler preempts it:
- If `q` is very small, responsiveness improves, but frequent context switching increases overhead.
- If `q` is very large, processes complete within their first slice and Round Robin degrades toward First-Come, First-Served (FCFS).

### How Does the Ready Queue Work?
The ready queue operates as a strict FIFO queue. Newly arriving processes enter the tail of the queue as soon as their arrival time is reached. When a running process exhausts its time quantum without finishing, it is preempted and appended to the tail of the queue after any processes that arrived at or before that boundary.

---

## Problem Statement

When multiple processes share a single CPU, non-preemptive execution allows long CPU-bound jobs to monopolize the processor and starve shorter interactive tasks. Round Robin solves this fairness problem by enforcing bounded time slices (`q`), guaranteeing that every process in the ready queue makes regular progress without starvation.

---

## Features

### Completed Features

**Phase 1 – Project Setup**
- React + Vite + Tailwind CSS v4 + Lucide React initialization
- Modular project structure and GitHub Pages base-path configuration (`/Round-Robin-Algo/`)
- Automated GitHub Actions workflow (`.github/workflows/deploy.yml`)

**Phase 2 – UI Design & Layout**
- Editorial design system in **Sandy White (`#F4F1EA`)** and **Deep Olive (`#3D4D39`)**
- Persistent **Light** (Sandy White) and **Dark** (Dark Olive) theme toggle via `localStorage`
- Responsive collapsible sidebar, mobile drawer, breadcrumb header, redesigned Dashboard, and module placeholders

**Phase 3 – Process Management**
- Add, edit, and delete processes (`id`, `arrivalTime`, `burstTime`)
- Input validation (unique Process IDs, non-negative Arrival Time, positive Burst Time, whitespace trimming)
- Confirmation dialog before clearing all processes
- Automatic `localStorage` persistence (`rr-scheduler-processes`) with safe handling for missing or malformed JSON

**Phase 4 – Round Robin Scheduling Algorithm**
- Pure, UI-independent Round Robin engine (`runRoundRobin(processes, timeQuantum)`)
- FIFO ready queue supporting arbitrary arrival times, exact boundary arrivals, CPU idle intervals, and floating-point-safe time arithmetic
- Scheduler page displaying Process Manager inputs, configurable Time Quantum (`q > 0`), simulation summary metrics (total processes, simulation time, CPU busy time, CPU idle time, context switches), and chronological execution timeline preview
- Automated unit test suite (`tests/roundRobin.test.js`) using Node's built-in test runner

**Phase 5 – Gantt Chart Visualization**
- Proportional horizontal Gantt Chart (`CPU Execution Timeline`) driven directly by `runRoundRobin` output
- Deterministic process colour mapping harmonizing with Sandy White and Deep Olive, plus a dedicated Process & CPU Idle legend
- Visually distinct `CPU IDLE` hatched blocks and aligned boundary timestamp markers
- Interactive segment hover/tap inspection and chronological Timeline Details table (`Segment | Process | Start | End | Duration`)
- Shared application state preserving results between Scheduler and Gantt Chart views

**Phase 6 – Performance Metrics & Analysis**
- Pure metrics calculation utility (`calculatePerformanceMetrics`) consuming actual `runRoundRobin` output
- Per-process **Completion Time (CT)**, **Turnaround Time (TAT = CT − AT)**, and **Waiting Time (WT = TAT − BT)** table with highlighted Average row
- **CPU Utilization** (`(CPU Busy Time / Total Elapsed Time) × 100`) with busy/idle/elapsed breakdown and progress bar
- **Throughput** (`Completed Processes / Total Elapsed Time` in processes per time unit)
- **Understanding Performance Metrics** section with student-friendly definitions and formulas
- Automatic stale-result invalidation whenever processes or time quantum change

**Phase 7 – Interactive CPU Simulation Playback**
- Interactive playback controller (`usePlayback`) animating the pre-computed `runRoundRobin` timeline without recalculating scheduling
- **Play / Pause / Resume / Reset** and **Step Forward / Step Backward** controls with boundary disabling and `"Simulation completed."` state
- Adjustable playback speed selector (**0.5x**, **1x**, **2x**, **4x**) using proportional recursive `setTimeout` timing (`1 simulation unit = 500ms` at `1x`)
- Live **Simulation Time** clock supporting fractional timestamps, active Gantt segment highlighting, auto-scroll, and `CPU IDLE` handling
- Real-time **Process Status** panel tracking `NOT ARRIVED`, `READY`, `RUNNING`, and `COMPLETED` states

**Phase 8 – CPU Scheduling Algorithm Comparison**
- Added **FCFS** (`fcfs.js`), **Non-Preemptive SJF** (`sjf.js`), and **Non-Preemptive Priority** (`priority.js`) alongside existing **Round Robin** (`roundRobin.js`)
- Backward-compatible **Priority** field in Process Manager (`1 = Highest`, defaults to `1` for existing stored processes)
- Side-by-side **Performance Comparison Table** highlighting best values and ties across Average WT, Average TAT, CPU Utilization, and Throughput
- Four comparative bar visualizations and four synchronized **Gantt Charts** sharing consistent process colours
- Workload-driven **Best-Performing Algorithm Insights** and student-friendly algorithm explanations
- Automatic stale-comparison invalidation whenever processes, priorities, or time quantum change

**Phase 9 – Testing, Optimization & Reliability**
- Hardened `priority` validation to enforce positive integers (`1 = Highest`) in both form validation and `localStorage` recovery
- Hardened `roundTime` against non-finite and large numeric values (`>= 1e6`)
- Extracted shared non-preemptive scheduler base (`nonPreemptiveBase.js`) for SJF and Priority
- Added React `ErrorBoundary` fallback UI (`ErrorBoundary.jsx`)
- Added WCAG keyboard accessibility (`:focus-visible` outlines, skip-to-content link, polite live-region announcements)
- Expanded automated test suite to 31 tests across 7 test files (algorithms, metrics, playback timers, comparison, storage/validation, and integration)

### Planned Features
- **Phase 10:** Final Deployment & Academic Documentation Polish

### Algorithm Assumptions (Phase 8)
- **FCFS:** Non-preemptive; executes in arrival order, preserving original input order on ties.
- **SJF:** Non-preemptive; selects the shortest available burst time among arrived processes (ties broken by arrival time, then input order).
- **Priority:** Non-preemptive; smaller priority numbers indicate higher priority (`1` = highest), with ties broken by arrival time, then input order.
- **Round Robin:** Preemptive FIFO ready queue using the configurable Time Quantum.
- All four algorithms run on the exact same immutable process snapshot.

---

## Technology Stack

- **Frontend:** React 19, JavaScript (ES Modules)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage`
- **Testing:** Node.js native test runner (`node --test`)
- **Linting:** `oxlint`
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages

---

## Algorithm Explanation

1. **Sort & Index:** Sort processes by `arrivalTime`, breaking ties deterministically by original input order.
2. **Initialize Clock:** Start simulation clock `t = 0` and enqueue all processes with `arrivalTime <= t`.
3. **Handle CPU Idle:** If the ready queue is empty, record an `IDLE` interval from `t` to the next process's `arrivalTime`, advance `t`, and enqueue arriving processes.
4. **Dispatch:** Dequeue the front process and execute for `slice = min(timeQuantum, remainingTime)`.
5. **Advance & Enqueue:** Advance `t = t + slice`, subtract `slice` from `remainingTime`, and enqueue any processes whose `arrivalTime <= t`.
6. **Requeue or Complete:** If `remainingTime > 0`, append the current process to the tail of the ready queue (after newly arrived processes). Otherwise, record its `completionTime`.
7. **Repeat:** Continue until all processes complete.

### Worked Example (`Time Quantum = 2`)

| Process ID | Arrival Time | Burst Time |
| ---------- | ------------ | ---------- |
| `P1`       | `0`          | `5`        |
| `P2`       | `1`          | `3`        |
| `P3`       | `2`          | `1`        |

- **Execution Sequence:** `P1 → P2 → P3 → P1 → P2 → P1`
- **Timeline Segments:** `P1 [0–2]`, `P2 [2–4]`, `P3 [4–5]`, `P1 [5–7]`, `P2 [7–8]`, `P1 [8–9]`
- **Completion Times:** `P1 = 9`, `P2 = 8`, `P3 = 5`
- **Total Simulation Time:** `9` (Busy: `9`, Idle: `0`, Context Switches: `5`)

---

## Project Structure

```text
round-robin-scheduler/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── public/
│   └── favicon.svg
├── src/
│   ├── algorithms/
│   │   ├── fcfs.js
│   │   ├── nonPreemptiveBase.js
│   │   ├── priority.js
│   │   ├── roundRobin.js
│   │   └── sjf.js
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── Logo.jsx
│   │   │   ├── NavigationItem.jsx
│   │   │   ├── PlaceholderPage.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── comparison/
│   │   │   ├── ComparisonCharts.jsx
│   │   │   ├── ComparisonControls.jsx
│   │   │   ├── ComparisonGanttGrid.jsx
│   │   │   ├── ComparisonInsights.jsx
│   │   │   └── ComparisonTable.jsx
│   │   ├── gantt/
│   │   │   ├── HorizontalGanttChart.jsx
│   │   │   ├── PlaybackControls.jsx
│   │   │   ├── ProcessLegend.jsx
│   │   │   ├── ProcessStatusPanel.jsx
│   │   │   └── TimelineTable.jsx
│   │   ├── layout/
│   │   │   ├── DashboardLayout.jsx
│   │   │   ├── Header.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── performance/
│   │   │   ├── MetricExplanations.jsx
│   │   │   ├── PerformanceSummary.jsx
│   │   │   ├── ProcessMetricsTable.jsx
│   │   │   └── UtilizationAndThroughput.jsx
│   │   └── process/
│   │       ├── DeleteConfirmation.jsx
│   │       ├── EmptyProcessState.jsx
│   │       ├── ProcessForm.jsx
│   │       ├── ProcessRow.jsx
│   │       └── ProcessTable.jsx
│   ├── hooks/
│   │   ├── useComparison.js
│   │   ├── usePlayback.js
│   │   ├── useProcesses.js
│   │   ├── useScheduler.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── AlgorithmComparison.jsx
│   │   ├── Dashboard.jsx
│   │   ├── GanttChart.jsx
│   │   ├── PerformanceAnalysis.jsx
│   │   ├── ProcessManager.jsx
│   │   └── Scheduler.jsx
│   ├── styles/
│   │   └── index.css
│   ├── utils/
│   │   ├── algorithmComparison.js
│   │   ├── ganttColors.js
│   │   ├── navigation.js
│   │   ├── performanceMetrics.js
│   │   ├── playbackHelpers.js
│   │   ├── processStorage.js
│   │   ├── processValidation.js
│   │   └── schedulingHelpers.js
│   ├── App.jsx
│   └── main.jsx
├── tests/
│   ├── comparison.test.js
│   ├── ganttColors.test.js
│   ├── integration.test.js
│   ├── performanceMetrics.test.js
│   ├── playback.test.js
│   ├── roundRobin.test.js
│   └── storageAndValidation.test.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---

## Installation and Local Setup

```bash
git clone https://github.com/ayush35099-cloud/Round-Robin-Algo.git
cd Round-Robin-Algo
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173/Round-Robin-Algo/`) in your browser.

---

## Testing & Quality Checks

Run the full automated test suite (Node.js native test runner, 31 tests across 7 files):
```bash
npm test
```

Run the linter (`oxlint`):
```bash
npm run lint
```

Generate the production bundle in `dist/`:
```bash
npm run build
```

### Validation Rules & Reliability
- **Process ID:** Required, trimmed, unique (case-insensitive).
- **Arrival Time:** Finite non-negative number (`>= 0`).
- **Burst Time:** Finite positive number (`> 0`).
- **Priority:** Positive integer (`>= 1`, `1 = Highest`; defaults to `1` for legacy stored data).
- **Time Quantum:** Finite positive number (`> 0`).
- **Known Limitations:** Browser testing is verified in Chromium-based webview; standalone Firefox/Safari desktop instances are not installed in this test environment.

---

## Deployment

This project deploys automatically to **GitHub Pages** via `.github/workflows/deploy.yml` whenever commits are pushed to `main` (or triggered manually via `workflow_dispatch`):
1. Checks out the repository and installs dependencies with `npm ci`.
2. Builds the Vite bundle with `base: '/Round-Robin-Algo/'` into `dist/`.
3. Configures GitHub Pages, uploads the `dist/` artifact, and deploys to the `github-pages` environment.

- **Live URL:** https://ayush35099-cloud.github.io/Round-Robin-Algo/

---

## Usage Guide

1. Open the website at https://ayush35099-cloud.github.io/Round-Robin-Algo/.
2. Navigate to **Process Manager** from the sidebar.
3. Add processes with unique Process IDs, non-negative Arrival Times, and positive Burst Times.
4. Open **Scheduler** from the sidebar or the **Go to Scheduler** button.
5. Configure a positive **Time Quantum** (default `2`).
6. Click **Run Simulation** to execute the Round Robin algorithm.
7. Review the **Simulation Summary**, then click **View Gantt Chart** (or open **Gantt Chart** in the sidebar) to inspect the proportional CPU Execution Timeline and use **Play / Pause / Step / Speed** controls to watch process states evolve in real time.
8. Open **Performance Analysis** in the sidebar to review per-process CT, TAT, WT, averages, CPU Utilization, Throughput, and metric formulas.
9. Open **Algorithm Comparison** in the sidebar, set the Round Robin Time Quantum, and click **Run Comparison** to compare FCFS, SJF, Priority, and Round Robin side by side.

---

## Development Roadmap

- **Phase 1 – Project Setup:** COMPLETED
- **Phase 2 – UI Design & Layout:** COMPLETED
- **Phase 3 – Process Management:** COMPLETED
- **Phase 4 – Round Robin Algorithm:** COMPLETED
- **Phase 5 – Gantt Chart Visualization:** COMPLETED
- **Phase 6 – Performance Calculations:** COMPLETED
- **Phase 7 – Interactive Simulation:** COMPLETED
- **Phase 8 – Performance Analysis:** COMPLETED
- **Phase 9 – Testing & Optimization:** COMPLETED
- **Phase 10 – Final Deployment & Documentation:** PLANNED

---

## Project Goals and Learning Outcomes

- **CPU Scheduling:** Understanding preemptive processor allocation across competing tasks.
- **FIFO Queues:** Modeling circular ready-queue ordering and deterministic arrival tie-breaking.
- **Time Slicing:** Observing how Time Quantum selection governs preemption frequency and context switches.
- **Process Management:** Validating, persisting, and decoupling process input state from scheduling logic.
- **Algorithm Simulation:** Building a pure, unit-tested scheduling engine independent of UI state.

---

## Team Members

1. Ayush Anjan Choudhary
2. Harsh Kumawat

---

## Author

- **Author:** Ayush Anjan Choudhary
- **GitHub:** https://github.com/ayush35099-cloud
