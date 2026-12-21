export interface SkillCategory {
  id: string;
  title: string;
  technologies: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud-platforms',
    title: 'Cloud Platforms',
    technologies: ['AWS', 'Microsoft Azure', 'DigitalOcean'],
  },
  {
    id: 'linux-scripting',
    title: 'Linux & Scripting',
    technologies: ['Linux', 'RHEL', 'Ubuntu', 'Bash', 'Shell Scripting'],
  },
  {
    id: 'containers-orchestration',
    title: 'Containers & Orchestration',
    technologies: ['Docker', 'Docker Compose', 'Podman', 'Kubernetes', 'Azure AKS', 'OpenShift'],
  },
  {
    id: 'cicd-gitops-iac',
    title: 'CI/CD, GitOps & IaC',
    technologies: ['Jenkins', 'GitLab CI/CD', 'ArgoCD', 'Terraform', 'Helm'],
  },
  {
    id: 'vcs-registries',
    title: 'Version Control & Registries',
    technologies: ['Git', 'GitHub', 'GitLab', 'Harbor', 'Azure Container Registry', 'Docker Hub'],
  },
  {
    id: 'monitoring-logging',
    title: 'Monitoring & Logging',
    technologies: ['Prometheus', 'Grafana', 'Loki', 'Promtail'],
  },
  {
    id: 'security-quality',
    title: 'Security & Code Quality',
    technologies: ['Trivy', 'SonarQube', 'SSL/TLS', 'SSH', 'Firewall'],
  },
  {
    id: 'database-storage',
    title: 'Database & Storage',
    technologies: ['PostgreSQL', 'MySQL', 'Redis', 'MinIO'],
  },
  {
    id: 'web-networking',
    title: 'Web Servers & Networking',
    technologies: ['Nginx', 'Apache', 'Tomcat', 'DNS', 'Kubernetes Ingress', 'Reverse Proxy'],
  },
];
