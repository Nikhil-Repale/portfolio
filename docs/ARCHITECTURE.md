# Architecture Documentation — Portfolio V2.0

## Frontend Architecture
- **Framework**: React 18 + TypeScript (strict mode) + Vite.
- **Routing**: `HashRouter` for zero-config compatibility on GitHub Pages (`/portfolio/`) and Nginx (`/`). Route-level code splitting via `React.lazy` and `Suspense`.
- **Styling**: Tailwind CSS (`darkMode: 'class'`) with `Inter` and `JetBrains Mono` typography and `prefers-reduced-motion` support.
- **Data Layer**: Typed data modules in `src/data/` decoupled from UI components.

## Dual Deployment Architecture
1. **Public Static Website**:
   `GitHub (main)` → `GitHub Actions` (`typecheck`, `lint`, `test`, `build` with `VITE_BASE_PATH=/portfolio/`) → `GitHub Pages`.
2. **Kubernetes Engineering Lab**:
   `GitHub` → `Jenkins` (`test`, `docker build` with `VITE_BASE_PATH=/`, `trivy` scan, `docker push`) → `Docker Hub` → `Helm / ArgoCD` → `Kubernetes`.
