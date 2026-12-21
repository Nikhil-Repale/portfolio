# Deployment Guide

## 1. GitHub Pages (Public Static Site)
The workflow `.github/workflows/deploy-pages.yml` automatically:
1. Runs `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`.
2. Builds with `VITE_BASE_PATH=/portfolio/`.
3. Deploys `./dist` to GitHub Pages on pushes to `main`.

## 2. Docker Local Run
```bash
docker build --build-arg VITE_BASE_PATH=/ -t nikhil2202/portfolio:v2.0.0 .
docker run -d -p 8080:8080 nikhil2202/portfolio:v2.0.0
```
Open `http://localhost:8080`.

## 3. Kubernetes Manifests
```bash
kubectl apply -f infrastructure/kubernetes/deployment.yaml
```

## 4. Helm Deployment (Dev / UAT / Prod)
```bash
helm upgrade --install portfolio-dev ./infrastructure/helm/portfolio -n portfolio-dev --create-namespace -f ./infrastructure/helm/portfolio/values-dev.yaml
helm upgrade --install portfolio-prod ./infrastructure/helm/portfolio -n portfolio --create-namespace -f ./infrastructure/helm/portfolio/values-prod.yaml
```

## 5. ArgoCD GitOps
```bash
kubectl apply -f infrastructure/argocd/application.yaml
```

## 6. Rollback Procedure
- **Kubernetes**: `kubectl -n portfolio rollout undo deployment/portfolio-deployment`
- **Helm**: `helm rollback portfolio-prod <revision> -n portfolio`
- **GitOps (ArgoCD)**: Revert the commit in Git; ArgoCD reconciles automatically.
