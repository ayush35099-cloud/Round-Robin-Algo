import {
  Activity,
  BarChart3,
  Cpu,
  GitCompareArrows,
  LayoutDashboard,
  ListChecks,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Editorial overview of Round Robin scheduling mechanics and module roadmap.',
  },
  {
    id: 'process-manager',
    label: 'Process Manager',
    icon: ListChecks,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Define and organize competing processes with arrival time and CPU burst length.',
  },
  {
    id: 'scheduler',
    label: 'Scheduler',
    icon: Cpu,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Configure the time quantum and execute step-by-step Round Robin allocation.',
  },
  {
    id: 'gantt-chart',
    label: 'Gantt Chart',
    icon: Activity,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Inspect chronological CPU execution intervals, idle gaps, and context switches.',
  },
  {
    id: 'performance-analysis',
    label: 'Performance Analysis',
    icon: BarChart3,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Evaluate waiting time, turnaround time, and sensitivity across time quanta.',
  },
  {
    id: 'algorithm-comparison',
    label: 'Algorithm Comparison',
    icon: GitCompareArrows,
    isImplemented: true,
    phaseLabel: 'Active',
    description:
      'Compare FCFS, non-preemptive SJF, Priority, and Round Robin on identical inputs.',
  },
];
