export interface ProjectChallenge {
  title: string;
  problem: string;
  investigation: string;
  action: string;
  result: string;
}

export interface PrimaryProject {
  id: string;
  slug: string;
  title: string;
  shortOverview: string;
  mainStack: string[];
  overview: string;
  techStack: string[];
  responsibilities: string[];
  challenges: ProjectChallenge[];
  diagramId?: 'narrative-iq' | 'aks-migration' | 'aws-migration';
}

export interface OtherProject {
  id: string;
  title: string;
  summary: string;
  techStack: string[];
}

export const primaryProjects: PrimaryProject[] = [
  {
    id: 'narrative-iq',
    slug: 'narrative-iq',
    title: 'Narrative IQ — AI Application Infrastructure',
    shortOverview:
      'AI-enabled application platform on Azure AKS involving frontend, backend, ingestion, scraping, embedding workloads, PostgreSQL, Redis, and MinIO.',
    mainStack: ['Azure AKS', 'Kubernetes', 'Docker', 'Jenkins', 'PostgreSQL', 'Redis', 'MinIO'],
    overview:
      'An AI-enabled application platform combining frontend and backend services, data ingestion, scraping, embedding workloads, relational database services, caching, and object storage. My work focused strictly on cloud and Kubernetes infrastructure, deployments, and troubleshooting—not AI model development.',
    techStack: [
      'Azure AKS',
      'Kubernetes',
      'Docker',
      'Jenkins',
      'Azure Container Registry',
      'ArgoCD (where implemented)',
      'Nginx',
      'PostgreSQL',
      'Redis',
      'MinIO',
      'Gunicorn',
    ],
    responsibilities: [
      'Cloud and on-premises application infrastructure management.',
      'Frontend and backend application deployments across environments.',
      'CI/CD pipeline management with Jenkins, Trivy container image scanning, and Azure Container Registry.',
      'Kubernetes workload management and application resource configuration.',
      'PostgreSQL, Redis, and MinIO infrastructure support.',
      'Ingress, SSL/TLS configuration, and production troubleshooting.',
    ],
    challenges: [
      {
        title: 'Kubernetes OOMKilled (Exit Code 137)',
        problem: 'Backend container terminated with OOMKilled and Exit Code 137 under load.',
        investigation:
          'Inspected Kubernetes pod termination details, memory limits, and Gunicorn worker memory utilization.',
        action:
          'Verified application recovery after pod restart and assessed Gunicorn worker and Kubernetes memory resource requirements.',
        result:
          'Confirmed: Application recovered after restart; proposed resource and worker adjustments for sustained load.',
      },
      {
        title: 'PostgreSQL Connection Exhaustion',
        problem: 'Application services encountered PostgreSQL connection exhaustion errors.',
        investigation:
          'Reviewed active database connections and compared them against application connection requirements.',
        action:
          'Documented connection pooling, connection limit sizing, and application-side connection management recommendations.',
        result:
          'Investigation completed with proposed pooling recommendations (distinguished from an implemented permanent fix).',
      },
      {
        title: 'MinIO Connectivity & Ingress',
        problem: 'Needed to verify MinIO API and console accessibility behind Kubernetes Ingress.',
        investigation:
          'Reviewed Kubernetes Services, Ingress configuration, container arguments, and API/console ports.',
        action: 'Tested the MinIO API health endpoint directly over HTTPS.',
        result:
          'Confirmed: MinIO API health endpoint responded over HTTPS; console accessibility remained an open issue.',
      },
      {
        title: 'Jenkins & Container Registry Authentication',
        problem:
          'CI/CD pipeline builds failed during container registry push due to authentication/connectivity errors.',
        investigation:
          'Verified registry DNS resolution, TLS handshake, endpoint URL, and Jenkins user connectivity.',
        action:
          'Isolated registry endpoint and credential binding requirements in the Jenkins pipeline configuration.',
        result:
          'Confirmed DNS and TLS connectivity from the Jenkins host; documented credential verification steps.',
      },
      {
        title: 'Redis Resource Utilization',
        problem: 'Observed high Redis memory consumption and growing persistence file size.',
        investigation:
          'Reviewed Redis infrastructure resource requirements, memory usage, and persistence considerations.',
        action: 'Evaluated memory and persistence sizing requirements with the team.',
        result: 'Investigation documented without claiming an unverified permanent resolution.',
      },
    ],
    diagramId: 'narrative-iq',
  },
  {
    id: 'ai-street-garbage-detection',
    slug: 'ai-street-garbage-detection',
    title: 'AI Street Garbage Detection',
    shortOverview:
      'Containerized AI-enabled application for street garbage detection with separated frontend, backend, and inference services.',
    mainStack: ['Docker', 'Linux', 'Nginx', 'Python', 'CI/CD', 'GitOps'],
    overview:
      'An AI-enabled application supporting street garbage detection through containerized frontend, backend, and AI service components. My role covered containerization, deployment configuration, and service connectivity—not AI model development.',
    techStack: ['Docker', 'Linux', 'Nginx', 'Python', 'CI/CD', 'GitOps (where implemented)'],
    responsibilities: [
      'Frontend and backend containerization using Docker.',
      'Application deployments and environment configuration separation.',
      'Container networking and Nginx reverse proxy configuration.',
      'Deployment automation and AI application infrastructure support.',
    ],
    challenges: [
      {
        title: 'Multi-Service Container Networking & Environment Configuration',
        problem:
          'Frontend, backend, and AI application services required consistent environment configuration and reliable inter-container routing.',
        investigation:
          'Checked container network configuration, Nginx proxy rules, and runtime environment variables.',
        action:
          'Standardized container startup configurations, separated environment variables, and verified internal service endpoints.',
        result:
          'Confirmed containers built cleanly and frontend-to-backend service communication functioned as expected.',
      },
    ],
  },
  {
    id: 'enterprise-aks-migration',
    slug: 'enterprise-aks-migration',
    title: 'Enterprise AKS Workload Migration',
    shortOverview:
      'Controlled migration of enterprise application workloads between Azure AKS node pools using labels, node selectors, taints, and tolerations.',
    mainStack: ['Azure AKS', 'Kubernetes', 'kubectl', 'Taints & Tolerations', 'Node Selectors'],
    overview:
      'Controlled migration of selected enterprise application workloads from an existing Azure AKS node pool to a target node pool while ensuring accurate Kubernetes scheduling.',
    techStack: [
      'Azure AKS',
      'Kubernetes',
      'kubectl',
      'Node Pools',
      'Node Selectors',
      'Labels',
      'Taints & Tolerations',
    ],
    responsibilities: [
      'Reviewing existing workload placement across AKS nodes.',
      'Assessing target node pool labels and taint configurations.',
      'Updating deployment scheduling configurations with node selectors and tolerations.',
      'Migrating selected application workloads individually and verifying pod placement.',
    ],
    challenges: [
      {
        title: 'Node Pool Scheduling Constraints',
        problem:
          'Application workloads needed to migrate to a dedicated target node pool with taints without remaining in Pending state.',
        investigation:
          'Reviewed existing node labels and taints on both source and target node pools using kubectl.',
        action:
          'Applied matching node selectors and tolerations to Deployment specifications and migrated selected applications individually.',
        result:
          'Confirmed: Pods scheduled onto the target node pool and reached Running deployment status.',
      },
    ],
    diagramId: 'aks-migration',
  },
  {
    id: 'healthcare-ai-platform',
    slug: 'healthcare-ai-platform',
    title: 'Healthcare AI Platform',
    shortOverview:
      'AI-enabled healthcare application hosted on DigitalOcean with Java, Python, and Managed PostgreSQL.',
    mainStack: ['DigitalOcean', 'Ubuntu', 'Java', 'Python', 'Managed PostgreSQL'],
    overview:
      'An AI-enabled healthcare application hosted on DigitalOcean infrastructure combining Java and Python backend services connected to Managed PostgreSQL.',
    techStack: ['DigitalOcean', 'Ubuntu', 'Java', 'Python', 'Managed PostgreSQL', 'Nginx'],
    responsibilities: [
      'Application infrastructure management on DigitalOcean Ubuntu instances.',
      'Java and Python application deployments and service management.',
      'Managed PostgreSQL database connectivity and SSL configuration.',
      'Linux administration and application deployment troubleshooting.',
    ],
    challenges: [
      {
        title: 'Application-to-Managed PostgreSQL Connectivity',
        problem:
          'Application services required verified connectivity and configuration alignment with DigitalOcean Managed PostgreSQL.',
        investigation:
          'Checked Ubuntu host firewall/network access, database connection strings, SSL parameters, and application service logs.',
        action:
          'Validated connection settings and verified database reachability from the Java and Python application hosts.',
        result:
          'Confirmed application services connected cleanly to Managed PostgreSQL after deployment.',
      },
    ],
  },
  {
    id: 'infra-monitoring-logging',
    slug: 'infra-monitoring-logging',
    title: 'Infrastructure Monitoring & Centralized Logging',
    shortOverview:
      'Previous employment experience configuring Prometheus, Grafana, Loki, and Promtail on Linux and AWS EC2.',
    mainStack: ['Prometheus', 'Grafana', 'Loki', 'Promtail', 'Linux', 'AWS EC2'],
    overview:
      'Previous professional experience setting up and troubleshooting infrastructure monitoring and centralized logging using Prometheus, Grafana, Loki, and Promtail on Linux and AWS EC2. This was a previous responsibility and is not part of my current role.',
    techStack: ['Prometheus', 'Grafana', 'Loki', 'Promtail', 'Linux', 'AWS EC2'],
    responsibilities: [
      'Monitoring and logging infrastructure configuration on Linux and AWS EC2.',
      'Linux systemd service configuration for Promtail, Loki, and Prometheus.',
      'Centralized log collection pipeline setup and Grafana dashboard configuration.',
      'Troubleshooting Loki and Promtail connectivity and configuration errors.',
    ],
    challenges: [
      {
        title: 'Loki & Promtail Service Connectivity and Configuration Errors',
        problem:
          'Centralized log shipping between Promtail agents and Loki experienced connectivity and configuration errors.',
        investigation:
          'Inspected systemd unit status, Promtail/Loki YAML configurations, listening ports, and journald service logs.',
        action:
          'Investigated endpoint configuration and service startup parameters across Linux hosts.',
        result:
          'Identified configuration and connectivity mismatches during troubleshooting (described strictly from verified investigation work).',
      },
    ],
  },
  {
    id: 'aws-cloud-migration-planning',
    slug: 'aws-cloud-migration-planning',
    title: 'AWS Cloud Migration Planning',
    shortOverview:
      'Infrastructure assessment and architecture planning for migrating an on-premises application to AWS (planning phase only).',
    mainStack: ['Amazon EC2', 'ECS Fargate', 'RDS PostgreSQL', 'Amazon S3'],
    overview:
      'Infrastructure assessment and architecture planning for migrating an existing application from on-premises infrastructure to AWS. This is a migration planning and architecture assessment effort—not a completed cloud migration.',
    techStack: ['Amazon EC2', 'ECS Fargate', 'RDS PostgreSQL', 'Amazon S3'],
    responsibilities: [
      'Application infrastructure assessment and dependency mapping.',
      'CPU, memory, and storage sizing across components.',
      'Dev, UAT, and Production environment planning.',
      'Evaluating EC2 vs. ECS Fargate container deployment architectures.',
      'Managed PostgreSQL (RDS) and S3 object storage planning, plus AI workload resource assessment.',
    ],
    challenges: [
      {
        title: 'Multi-Environment Sizing & Compute Model Assessment',
        problem:
          'Application components and AI workloads had varying CPU, memory, and operational requirements across non-production and production.',
        investigation:
          'Assessed component-level resource baselines, stateful dependencies, and scaling needs.',
        action:
          'Proposed EC2 for suitable non-production workloads, ECS Fargate for production containers, and RDS PostgreSQL + S3 for managed state.',
        result:
          'Delivered documented AWS migration planning and sizing assessment (awaiting provisioning/execution).',
      },
    ],
    diagramId: 'aws-migration',
  },
];

export const otherProjects: OtherProject[] = [
  {
    id: 'tender-sphere',
    title: 'Tender Sphere',
    summary:
      'Managed on-premises Docker and Jenkins deployment workflows for a Python application, including investigating missing browser dependencies inside containers.',
    techStack: ['Docker', 'Jenkins', 'Python', 'Linux'],
  },
  {
    id: 'zoho-sia-crm',
    title: 'Zoho SIA Global CRM',
    summary:
      'Supported frontend and backend containerization, Docker networking, Nginx and Python services, deployment automation, and API/frontend accessibility validation.',
    techStack: ['Docker', 'Nginx', 'Python', 'CI/CD'],
  },
];
