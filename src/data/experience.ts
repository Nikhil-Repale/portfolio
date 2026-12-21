export interface ExperienceEntry {
  id: string;
  role: string;
  employmentType: 'Full-Time' | 'Internship';
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: 'cloudops-fulltime',
    role: 'Junior CloudOps Engineer',
    employmentType: 'Full-Time',
    company: 'Rabbit and Tortoise Technology Solutions',
    location: 'Pune, Maharashtra, India',
    period: 'November 2025 – Present',
    responsibilities: [
      'Manage cloud and on-premises Linux infrastructure and deploy applications across Dev, UAT, and Production environments.',
      'Build and maintain Jenkins CI/CD pipelines, Docker containers, Trivy vulnerability scans, and GitOps-based deployments.',
      'Manage Kubernetes and Azure AKS workloads, including node pool and workload migrations using labels, node selectors, and tolerations.',
      'Support PostgreSQL, Redis, and MinIO infrastructure alongside DNS, SSL/TLS, Kubernetes Ingress, and Nginx reverse proxy configuration.',
      'Conduct cloud migration planning, resource sizing assessments, production troubleshooting, and AI application deployment support.',
    ],
    technologies: [
      'AWS',
      'Azure AKS',
      'DigitalOcean',
      'Kubernetes',
      'Docker',
      'Jenkins',
      'Trivy',
      'ArgoCD',
      'Nginx',
      'PostgreSQL',
      'Redis',
      'MinIO',
    ],
  },
  {
    id: 'linux-intern',
    role: 'Linux Intern',
    employmentType: 'Internship',
    company: 'Rabbit and Tortoise Technology Solutions',
    location: 'Pune, Maharashtra, India',
    period: 'May 2025 – November 2025',
    responsibilities: [
      'Administered Linux servers (RHEL and Ubuntu), managing users, permissions, systemd services, and host networking.',
      'Configured previous infrastructure monitoring with Prometheus and Grafana, and centralized logging with Loki and Promtail on Linux and AWS EC2.',
      'Troubleshot Linux service configurations, connectivity issues, and supported container/deployment workflows.',
    ],
    technologies: [
      'Linux',
      'RHEL',
      'Ubuntu',
      'Docker',
      'Prometheus',
      'Grafana',
      'Loki',
      'Promtail',
      'AWS',
    ],
  },
];
