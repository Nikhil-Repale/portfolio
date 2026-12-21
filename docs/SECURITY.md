# Security Overview

## Content & Data Hygiene
- No company credentials, internal IPs, private repository URLs, kubeconfigs, API keys, or customer data are included in the repository.
- Architecture diagrams and troubleshooting case studies are sanitized.

## Container & Nginx Hardening
- **Multi-stage Docker build**: Build dependencies (`node:20-alpine`) are excluded from the runtime image (`nginx:1.27-alpine`).
- **Non-root execution**: Container runs as `nginx` (UID 101) on port `8080` with `allowPrivilegeEscalation: false` and dropped Linux capabilities (`drop: ["ALL"]`) in Kubernetes manifests.
- **Nginx Security Headers** (`nginx.conf`):
  - `X-Frame-Options: SAMEORIGIN`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: geolocation=(), microphone=(), camera=()`
  - `Content-Security-Policy` restricting script/style/font/image/connect origins.

## CI/CD Security
- `Jenkinsfile` uses Jenkins `withCredentials` bindings (`--password-stdin` for Docker login) and runs `trivy image` vulnerability scanning before pushing.
- External links use `rel="noopener noreferrer"`.
- Markdown rendering via `react-markdown` avoids raw HTML injection (`dangerouslySetInnerHTML` is never used).
