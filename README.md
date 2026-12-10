# Round Robin CPU Scheduling Simulator

An interactive Operating Systems web application built to simulate and visualize the preemptive Round Robin CPU scheduling algorithm.

## Current Development Phase

**Phase 1 – Project Setup & Dashboard Foundation**

Phase 1 establishes:
- React + Vite + Tailwind CSS + Lucide React project structure
- Responsive dark-mode developer dashboard shell
- Placeholder navigation for upcoming simulator modules
- Automated GitHub Pages deployment via GitHub Actions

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

Ensure `base` in `vite.config.js` matches your GitHub repository name (`/<repo-name>/`).

## Links

- **GitHub Repository:** _Pending repository setup_
- **Live Website:** _Pending verified GitHub Pages deployment_
