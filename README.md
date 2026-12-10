# Round Robin CPU Scheduling Simulator

An interactive, client-side Operating Systems web application for simulating **Round Robin (RR)** CPU scheduling, visualizing execution timelines, analyzing performance metrics, watching step-by-step CPU playback, and comparing **FCFS**, **Non-Preemptive SJF**, **Non-Preemptive Priority**, and **Round Robin** on identical workloads.

- **Live Website:** https://ayush35099-cloud.github.io/Round-Robin-Algo/
- **GitHub Repository:** https://github.com/ayush35099-cloud/Round-Robin-Algo
- **Release Status:** **v1.0 — All 10 Development Phases Completed**

---

## Project Overview

The **Round Robin CPU Scheduling Simulator** is an academic and educational web platform built with React and Vite. It allows students and instructors to define custom CPU processes (Process ID, Arrival Time, Burst Time, and Priority), run preemptive Round Robin simulations with a configurable Time Quantum, inspect proportional Gantt Charts, step through live execution playback, evaluate quantitative CPU metrics, and compare four classic scheduling algorithms side by side.

---

## Problem Statement

In multitasking operating systems, multiple runnable processes compete for a single CPU core. Non-preemptive scheduling can allow long CPU-bound tasks to monopolize the processor and starve shorter interactive tasks (the convoy effect). Conversely, overly aggressive time-slicing increases context-switch overhead. This simulator makes those scheduling trade-offs visible, measurable, and interactive in the browser without requiring any backend setup.

---

## Project Objectives

- Model preemptive Round Robin scheduling accurately using a deterministic FIFO ready queue.
- Provide clear visual feedback via proportional Gantt Charts and explicit `CPU IDLE` intervals.
- Calculate exact per-process and aggregate performance metrics (CT, TAT, WT, CPU Utilization, Throughput).
- Enable interactive playback (Play, Pause, Resume, Reset, Step Forward/Backward, Speed Control) with live process state tracking.
- Compare FCFS, Non-Preemptive SJF, Non-Preemptive Priority, and Round Robin on an identical process snapshot.
- Deliver an accessible, responsive, zero-backend application deployed via GitHub Actions to GitHub Pages.

---

## Key Features

1. **Process Management:** Create, edit, delete, and clear processes (`id`, `arrivalTime`, `burstTime`, `priority`) with strict validation and confirmation before bulk deletion.
2. **Round Robin Scheduling:** Preemptive FIFO ready-queue engine (`runRoundRobin`) with configurable Time Quantum (`q > 0`), exact boundary arrival ordering, CPU idle tracking, and floating-point-safe arithmetic.
3. **Gantt Chart Visualization:** Proportional horizontal execution blocks, aligned boundary timestamps, consistent process colour mapping, hatched `CPU IDLE` blocks, and a chronological Timeline Details table.
4. **Performance Metrics:** Per-process Completion Time, Turnaround Time, Waiting Time, Average TAT/WT, CPU Utilization progress bar, Throughput, and student-friendly formula explanations.
5. **Interactive Simulation Playback:** Play, Pause, Resume, Reset, Step Forward/Backward, `0.5x`–`4x` speed selector, fractional `MM:SS` simulation clock, active segment auto-scroll, and live process status (`NOT ARRIVED`, `READY`, `RUNNING`, `COMPLETED`).
6. **CPU Scheduling Algorithm Comparison:** Side-by-side comparison table (highlighting winners and ties), four comparative bar visualizations, four synchronized Gantt Charts, workload-driven insights, and algorithm explanations.
7. **FCFS (First Come First Served):** Non-preemptive arrival-order execution.
8. **Non-Preemptive SJF (Shortest Job First):** Shortest burst selection among arrived processes.
9. **Non-Preemptive Priority Scheduling:** Smallest priority number (`1 = Highest`) selection among arrived processes.
10. **Responsive UI:** Adaptive layouts for desktop, tablet, and mobile with internal horizontal scrolling for wide tables and timelines.
11. **Dark and Light Themes:** Editorial **Sandy White (`#F4F1EA`)** and **Deep Olive (`#3D4D39`)** light mode paired with a **Dark Olive (`#212B22`)** dark mode, persisted in `localStorage`.
12. **Browser-Side Persistence & Reliability:** Automatic `localStorage` persistence (`rr-scheduler-processes`), malformed JSON recovery, stale-result invalidation, and React `ErrorBoundary` fallback.

---

## Supported Algorithms

| Algorithm | Preemption | Selection Rule | Tie-Breaking Convention |
| --- | --- | --- | --- |
| **FCFS** | Non-preemptive | Earliest `arrivalTime` | Original input order |
| **SJF** | Non-preemptive | Smallest `burstTime` among arrived processes | `arrivalTime`, then original input order |
| **Priority** | Non-preemptive | Smallest `priority` number (`1 = Highest`) among arrived processes | `arrivalTime`, then original input order |
| **Round Robin** | Preemptive | Circular FIFO ready queue with Time Quantum `q` | New arrivals (including exact slice boundaries) enter before incomplete process requeue |

---

## Performance Metrics

- **Completion Time (CT):** Timestamp when a process finishes its final CPU execution unit.
- **Turnaround Time (TAT):** `TAT = Completion Time - Arrival Time`
- **Waiting Time (WT):** `WT = Turnaround Time - Burst Time`
- **Average Waiting Time:** `Average WT = Sum of WT / Number of Processes`
- **Average Turnaround Time:** `Average TAT = Sum of TAT / Number of Processes`
- **CPU Utilization:** `CPU Utilization = (CPU Busy Time / Total Elapsed Time) × 100`
- **Throughput:** `Throughput = Completed Processes / Total Elapsed Time` (processes per time unit)

---

## Technology Stack

Verified from `package.json`:
- **UI Library:** React `19.3.1`, React DOM `19.3.1`
- **Build Tool:** Vite `8.4.0` (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS `4.3.5` (`@tailwindcss/vite`)
- **Icons:** Lucide React `1.89.0`
- **Linting:** `oxlint` `1.94.0`
- **Testing:** Node.js native test runner (`node --test`)
- **Persistence:** Browser `localStorage`
- **CI/CD & Hosting:** GitHub Actions + GitHub Pages

---

## Project Architecture

- **React Frontend (`src/App.jsx`, `src/pages/*`):** Single-page application coordinating Dashboard, Process Manager, Scheduler, Gantt Chart & Playback, Performance Analysis, and Algorithm Comparison.
- **Scheduling Engine (`src/algorithms/*`):** Pure, UI-independent modules (`roundRobin.js`, `fcfs.js`, `sjf.js`, `priority.js`, `nonPreemptiveBase.js`) that never mutate input arrays.
- **Shared State & Hooks (`src/hooks/*`):** `useProcesses` (CRUD + `localStorage`), `useScheduler` & `useComparison` (signature-based stale-result invalidation), `usePlayback` (cleanup-safe `setTimeout` playback), and `useTheme` (theme persistence).
- **Utilities (`src/utils/*`):** `performanceMetrics.js`, `playbackHelpers.js`, `algorithmComparison.js`, `ganttColors.js`, `processStorage.js`, `processValidation.js`, and `schedulingHelpers.js`.
- **Error Resilience & Accessibility:** `ErrorBoundary.jsx`, `:focus-visible` keyboard rings, skip-to-main-content link, and polite ARIA live regions.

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

## Installation and Setup

```bash
git clone https://github.com/ayush35099-cloud/Round-Robin-Algo.git
cd Round-Robin-Algo
npm install
npm run dev
```

Open the local development URL printed by Vite (typically `http://localhost:5173/Round-Robin-Algo/`) in your browser.

---

## Testing

```bash
npm test
```
Runs the Node.js test suite (`tests/*.test.js`) covering all four scheduling algorithms, metric calculations, playback timing/state helpers, comparison & tie detection, storage recovery, input validation, and end-to-end integration.

```bash
npm run lint
```
Runs `oxlint` across all JavaScript and JSX source files.

```bash
npm run build
```
Generates the optimized production bundle in `dist/` using Vite with `base: '/Round-Robin-Algo/'`.

---

## Live Deployment

- **Live URL:** https://ayush35099-cloud.github.io/Round-Robin-Algo/

Deployment is automated through `.github/workflows/deploy.yml` on pushes to `main` (and `workflow_dispatch`):
1. `build` job runs `npm ci`, `npm run build`, configures GitHub Pages, and uploads `./dist`.
2. `deploy` job publishes the artifact to the `github-pages` environment via `actions/deploy-pages@v4`.

---

## Team Members

1. Ayush Anjan Choudhary
2. Harsh Kumawat

---

## Project Roadmap

- **Phase 1 – Project Setup:** COMPLETED
- **Phase 2 – UI Design & Layout:** COMPLETED
- **Phase 3 – Process Management:** COMPLETED
- **Phase 4 – Round Robin Scheduling Algorithm:** COMPLETED
- **Phase 5 – Gantt Chart Visualization:** COMPLETED
- **Phase 6 – Performance Metrics & Analysis:** COMPLETED
- **Phase 7 – Interactive Simulation Playback:** COMPLETED
- **Phase 8 – Algorithm Comparison:** COMPLETED
- **Phase 9 – Testing & Optimization:** COMPLETED
- **Phase 10 – Final Polish & Documentation:** COMPLETED

---

## Learning Outcomes

- **Operating Systems:** Practical modeling of preemptive time-sharing, FIFO ready queues, context switching, CPU idle intervals, and non-preemptive vs. preemptive scheduling trade-offs.
- **Algorithms & Data Structures:** Deterministic tie-breaking, floating-point-safe timeline arithmetic, and complexity-clean scheduling loops.
- **Frontend Engineering:** Modular React 19 architecture, custom hooks, CSS custom-property theming, WCAG keyboard accessibility, and Error Boundaries.
- **Software Quality & CI/CD:** Automated unit/integration testing with `node --test`, static linting with `oxlint`, and automated GitHub Pages deployment.

---

## Limitations and Future Scope

- **Browser Compatibility:** Interactive browser verification was conducted in Chromium-based webview; standalone Firefox and Safari desktop browsers were not separately tested in this environment.
- **Algorithm Scope:** SJF and Priority are non-preemptive by design in this release; preemptive variants (SRTF, Preemptive Priority) and Multilevel Feedback Queues are left as potential future extensions.
- **Client-Only Storage:** Process data is stored locally in browser `localStorage` and is not synced across devices.
