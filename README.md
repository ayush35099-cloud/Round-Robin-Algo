# Round Robin CPU Scheduling Simulator

An interactive Operating Systems web application built to simulate and visualize the preemptive Round Robin CPU scheduling algorithm.

## Current Development Phase

**Phase 2 – Editorial UI Design & Layout**

Completed so far:
- **Phase 1:** React + Vite + Tailwind CSS v4 + Lucide React project structure and automated GitHub Pages workflow (`.github/workflows/deploy.yml`)
- **Phase 2:** Deep Crimson Burgundy & Warm Ivory Cream design system, dark/light theme toggle with `localStorage` persistence, responsive sidebar & header, redesigned Dashboard, and dedicated placeholder pages

## Technology Stack

- **Frontend:** React 19, JavaScript (ES Modules)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** Lucide React
- **Hosting:** GitHub Pages (via GitHub Actions)

## Installation

```bash
npm install
```

## Local Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## GitHub Pages Deployment

Deployment is automated using `.github/workflows/deploy.yml`:
1. Push commits to the `main` branch (or trigger `workflow_dispatch` manually from the Actions tab).
2. In your GitHub repository settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow builds the `dist/` directory and deploys it to GitHub Pages.

`base` in `vite.config.js` is configured as `/Round-Robin-Algo/`.

## Links

- **GitHub Repository:** https://github.com/ayush35099-cloud/Round-Robin-Algo.git
- **Live Website:** https://ayush35099-cloud.github.io/Round-Robin-Algo/
