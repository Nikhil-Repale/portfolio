interface DiagramProps {
  variant: 'narrative-iq' | 'aks-migration' | 'aws-migration';
}

export function ArchitectureDiagramCard({ variant }: DiagramProps) {
  if (variant === 'narrative-iq') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-surface-950/70">
        <div className="mb-3">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Sanitized Application Architecture (Azure AKS)
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-center dark:border-slate-700 dark:bg-surface-900">
            <p className="text-[11px] font-medium text-slate-500">Edge / Ingress</p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              HTTPS → Kubernetes Ingress (TLS)
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Nginx &amp; DNS routing</p>
          </div>
          <div className="rounded-lg border border-blue-500/40 bg-white p-3.5 text-center dark:bg-surface-900">
            <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">AKS Workloads</p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              Frontend + Python/Gunicorn Backend
            </p>
            <p className="mt-1 text-[11px] text-slate-500">
              Ingestion, Scraping &amp; Embedding Services
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-center dark:border-slate-700 dark:bg-surface-900">
            <p className="text-[11px] font-medium text-slate-500">Backing Services</p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              PostgreSQL • Redis • MinIO
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Database, Cache &amp; Object Storage</p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'aks-migration') {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-surface-950/70">
        <div className="mb-3">
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Before &amp; After — AKS Node Pool Migration
          </span>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-surface-900">
            <p className="text-[11px] font-medium text-slate-500">Before</p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              Source AKS Node Pool
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Existing workload placement</p>
          </div>
          <div className="rounded-lg border border-blue-500/40 bg-white p-3.5 dark:bg-surface-900">
            <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
              Scheduling Update
            </p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              Node Selectors + Tolerations
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Updated individually per Deployment</p>
          </div>
          <div className="rounded-lg border border-emerald-500/40 bg-white p-3.5 dark:bg-surface-900">
            <p className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">After</p>
            <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
              Target Tainted Node Pool
            </p>
            <p className="mt-1 text-[11px] text-slate-500">Verified pod placement via kubectl</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-amber-500/30 bg-slate-50 p-5 dark:bg-surface-950/70">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
          Proposed AWS Migration Architecture
        </span>
        <span className="rounded bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:text-amber-300">
          Planning &amp; Assessment Phase
        </span>
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-surface-900">
          <p className="text-[11px] font-medium text-slate-500">Non-Production</p>
          <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">Amazon EC2</p>
          <p className="mt-1 text-[11px] text-slate-500">Dev / UAT workload sizing</p>
        </div>
        <div className="rounded-lg border border-blue-500/40 bg-white p-3.5 dark:bg-surface-900">
          <p className="text-[11px] font-medium text-blue-600 dark:text-blue-400">
            Production Compute
          </p>
          <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
            Amazon ECS Fargate
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Containerized production services</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-700 dark:bg-surface-900">
          <p className="text-[11px] font-medium text-slate-500">Managed Data &amp; Storage</p>
          <p className="mt-1 text-xs font-semibold text-slate-900 dark:text-white">
            RDS PostgreSQL + Amazon S3
          </p>
          <p className="mt-1 text-[11px] text-slate-500">Managed database &amp; object storage</p>
        </div>
      </div>
    </div>
  );
}
