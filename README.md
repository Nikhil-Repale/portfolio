# Nikhil Repale — CloudOps & DevOps Portfolio

A clean, minimal, static-first single-page CloudOps and DevOps portfolio built with React, TypeScript, Vite, and Tailwind CSS, paired with Docker, Nginx, Jenkins, Kubernetes, Helm, ArgoCD, and GitHub Actions deployment configurations.

## Structure

7-section single-page layout with sticky navigation, active section highlighting, dark/light themes, and dedicated project detail views (`/projects/:slug`):

1. **Home** (`#home`) — Profile, headline, verified experience, View Projects, Download Resume (`Nikhil_Repale_DevOps_Resume.pdf`), LinkedIn & GitHub.
2. **About Me** (`#about`) — CloudOps, Linux, Kubernetes, CI/CD, Trivy image scanning, GitOps, and AI application deployment.
3. **Technical Skills** (`#skills`) — 9 compact categories with official technology SVG logos (no skill percentages or proficiency labels).
4. **Professional Experience** (`#experience`) — Separate `Junior CloudOps Engineer` (`Nov 2025 – Present`) and `Linux Intern` (`May 2025 – Nov 2025`) timeline.
5. **Projects** (`#projects`) — 6 primary projects (`Narrative IQ`, `AI Street Garbage Detection`, `Enterprise AKS Workload Migration`, `Healthcare AI Platform`, `Infrastructure Monitoring & Centralized Logging`, `AWS Cloud Migration Planning`) with dedicated detail pages, plus `Other Professional Projects` (`Tender Sphere`, `Zoho SIA Global CRM`).
6. **Certifications** (`#certifications`) — AWS Certified Solutions Architect – Associate & Red Hat Certified System Administrator (RHCSA).
7. **Contact** (`#contact`) — Email, LinkedIn, GitHub, Location, and Download Resume button.

## Local Development

```bash
npm install
npm run dev
```

## Build & Quality Commands

```bash
npm run typecheck   # TypeScript check
npm run lint        # ESLint
npm test            # Vitest unit tests
npm run build       # Production build (dist/)
```

## Deployment

- **GitHub Pages**: `.github/workflows/deploy-pages.yml` builds with `VITE_BASE_PATH=/portfolio/` and deploys `./dist` on pushes to `main`.
- **Docker / Kubernetes**: Multi-stage non-root `Dockerfile`, `nginx.conf` with security headers, `Jenkinsfile` with Trivy scan, Kubernetes manifests (`infrastructure/kubernetes/`), Helm chart (`infrastructure/helm/portfolio/`), and ArgoCD `Application` (`infrastructure/argocd/`). See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
