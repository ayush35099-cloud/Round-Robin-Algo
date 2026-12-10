import {
  Activity,
  BarChart3,
  Cpu,
  LayoutDashboard,
  ListChecks,
} from 'lucide-react';

export const NAV_ITEMS = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    isImplemented: true,
    description: 'Project overview, architecture status, and phase roadmap.',
  },
  {
    id: 'process-manager',
    label: 'Process Manager',
    icon: ListChecks,
    isImplemented: false,
    description: 'Configure processes with arrival time and burst time.',
  },
  {
    id: 'scheduler',
    label: 'Scheduler',
    icon: Cpu,
    isImplemented: false,
    description: 'Set time quantum and execute the Round Robin algorithm.',
  },
  {
    id: 'gantt-chart',
    label: 'Gantt Chart',
    icon: Activity,
    isImplemented: false,
    description: 'Inspect CPU execution timeline and context switches.',
  },
  {
    id: 'performance-analysis',
    label: 'Performance Analysis',
    icon: BarChart3,
    isImplemented: false,
    description: 'Compare waiting time, turnaround time, and quantum values.',
  },
];
