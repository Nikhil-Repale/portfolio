import { Cpu, Globe, Lock, Shield, Terminal } from 'lucide-react';

interface TechBadgeProps {
  name: string;
}

function TechIcon({ name }: { name: string }) {
  const key = name.toLowerCase();

  if (key.includes('aws') || key.includes('amazon') || key.includes('ec2') || key.includes('ecs') || key.includes('rds') || key.includes('s3')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#FF9900"
          d="M6.5 14.5c3.5 2.4 7.7 2.5 11.2.4.4-.2.8.2.5.6-3.7 2.8-8.6 2.8-12.3.1-.4-.3-.1-.8.6-1.1zm12.3-1.4c-.3-.4-1.7-.2-2.4-.1-.2 0-.2-.2 0-.3 1.2-.8 3.1-.6 3.3-.3.2.3-.1 2.2-1.2 3.1-.2.1-.3.1-.2-.1.2-.6.8-1.9.5-2.3z"
        />
        <path
          fill="currentColor"
          d="M7.5 11.5h1.6l.5-1.5h2.2l.5 1.5h1.6L11.7 5h-2l-2.2 6.5zm2.4-2.8.7-2.2.7 2.2H9.9z"
        />
      </svg>
    );
  }

  if (key.includes('azure') || key.includes('aks') || key.includes('acr')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#0078D4" d="M13.2 3L5.5 18h4.2l2.1-4.3 4.6 4.3H21L13.2 3zm-2.4 8.6L7.9 16.5H4.2l4.9-9.4 1.7 4.5z" />
      </svg>
    );
  }

  if (key.includes('digitalocean')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#0080FF"
          d="M12 3a9 9 0 0 0-9 9h3.5A5.5 5.5 0 1 1 12 17.5V21a9 9 0 0 0 0-18zm0 11.5H9.2v2.8H12v-2.8zm-2.8 2.8H7v2.2h2.2v-2.2z"
        />
      </svg>
    );
  }

  if (key.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#2496ED"
          d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zm-3 0h2.2v2.2H7V6zm0 3h2.2v2.2H7V9zm3 0h2.2v2.2H10V9zm3 0h2.2v2.2H13V9zm3 0h2.2v2.2H16V9zm5.4 1.7c-.5-.4-1.6-.5-2.5-.3-.1-.9-.7-1.7-1.4-2.2l-.3-.2-.2.3c-.4.6-.5 1.6-.1 2.3-.3.2-.9.4-1.7.4H2.5l-.1.6c-.2 1.8.4 3.6 1.5 4.8 1.2 1.2 2.9 1.8 5 1.8 4.6 0 8-2.1 9.6-6 .6 0 1.9 0 2.6-1.2.1-.1.3-.4.3-.3z"
        />
      </svg>
    );
  }

  if (key.includes('kubernetes') || key === 'kubectl') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#326CE5"
          d="M12 2.2l7.8 3.8 1.9 8.5-5.4 6.8H7.7l-5.4-6.8L4.2 6 12 2.2zm0 4.3a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm0 2.5a3 3 0 1 1 0 6 3 3 0 0 1 0-6z"
        />
      </svg>
    );
  }

  if (key.includes('openshift') || key.includes('rhel')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="#EE0000" strokeWidth="2.4" />
        <path fill="#EE0000" d="M8.5 11.2h7v1.8h-7z" />
      </svg>
    );
  }

  if (key.includes('ubuntu')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="6" fill="none" stroke="#E95420" strokeWidth="2.2" />
        <circle cx="12" cy="4.2" r="1.7" fill="#E95420" />
        <circle cx="5.2" cy="16" r="1.7" fill="#E95420" />
        <circle cx="18.8" cy="16" r="1.7" fill="#E95420" />
      </svg>
    );
  }

  if (key.includes('linux')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#F59E0B"
          d="M12 3c-2.5 0-4 2-4 4.8 0 1.4-.5 2.5-1.4 3.8-.9 1.2-1.1 2.7-.6 4 .5 1.1 1.6 2 3 2.3l-.5 1.6h2.2l.4-1.3h1.8l.4 1.3h2.2l-.5-1.6c1.4-.3 2.5-1.2 3-2.3.5-1.3.3-2.8-.6-4-.9-1.3-1.4-2.4-1.4-3.8C16 5 14.5 3 12 3z"
        />
      </svg>
    );
  }

  if (key.includes('jenkins')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#D33833" />
        <path fill="#fff" d="M12 6.5a3.5 3.5 0 0 0-3.5 3.5c0 1.5.9 2.7 2.2 3.2L9.5 17h5l-1.2-3.8A3.5 3.5 0 0 0 12 6.5z" />
      </svg>
    );
  }

  if (key.includes('gitlab')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#FC6D26" d="M12 20.5L3.5 13l2-6.5 2.5 5h8l2.5-5 2 6.5-8.5 7.5z" />
      </svg>
    );
  }

  if (key.includes('argocd')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="#EF7B4D" strokeWidth="2.2" />
        <circle cx="12" cy="12" r="3.2" fill="#EF7B4D" />
      </svg>
    );
  }

  if (key.includes('terraform')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#7B42BC" d="M4 4l5.2 3v6L4 10V4zm6 3.5l5.2 3v6l-5.2-3v-6zm6 0L21.2 4.5v6L16 13.5v-6zm-6 7.5l5.2 3v6L10 21v-6z" />
      </svg>
    );
  }

  if (key.includes('helm')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="7" fill="none" stroke="#0F1689" strokeWidth="2.2" />
        <path stroke="#277A9F" strokeWidth="1.8" d="M12 2.5v19M2.5 12h19M5.2 5.2l13.6 13.6M18.8 5.2L5.2 18.8" />
      </svg>
    );
  }

  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="currentColor"
          d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.95.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"
        />
      </svg>
    );
  }

  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path
          fill="#F05032"
          d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 0 0-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 0 1 1.8 1.8l2.2 2.2a1.4 1.4 0 1 1-.8.8l-2-2v5.4a1.4 1.4 0 1 1-1.1 0V9.3a1.4 1.4 0 0 1-.8-1.9L8.5 5.1 2.4 11.2a1.2 1.2 0 0 0 0 1.7l8.8 8.8a1.2 1.2 0 0 0 1.7 0l8.7-8.8a1.2 1.2 0 0 0 0-1.7z"
        />
      </svg>
    );
  }

  if (key.includes('prometheus')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="#E6522C" />
        <path fill="#fff" d="M12 6.5c1.5 2 2.4 3.5 2.4 5a2.4 2.4 0 1 1-4.8 0c0-1.5.9-3 2.4-5zm-3.5 9.5h7v1.5h-7V16z" />
      </svg>
    );
  }

  if (key.includes('grafana') || key.includes('loki') || key.includes('promtail')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" fill="none" stroke="#F46800" strokeWidth="2.4" />
        <circle cx="12" cy="12" r="3" fill="#F46800" />
      </svg>
    );
  }

  if (key.includes('trivy')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#1904DA" d="M12 2.5L4 6v5.5c0 4.9 3.4 9.4 8 10.5 4.6-1.1 8-5.6 8-10.5V6l-8-3.5z" />
        <path fill="#fff" d="M8.5 9h7v1.8h-2.6V16h-1.8v-5.2H8.5V9z" />
      </svg>
    );
  }

  if (key.includes('sonarqube')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="none" stroke="#4E9BCD" strokeWidth="2" d="M4 16c4-6 10-8 16-8M4 12c3.5-4.5 8-6 13-6M4 20c5-7 11-9 16-9" />
      </svg>
    );
  }

  if (key.includes('postgresql')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <ellipse cx="12" cy="9" rx="6.5" ry="5" fill="#336791" />
        <path fill="#336791" d="M7.5 12.5c0 3.5 1.5 7 4.5 7s4.5-3.5 4.5-7" />
      </svg>
    );
  }

  if (key.includes('mysql')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#00758F" d="M4 16c2.5-5 6.5-8.5 12-9 2 1.5 3.5 3.5 4 6-3-1-6-.5-9 1.5-2.5 1.5-4.5 2-7 1.5z" />
      </svg>
    );
  }

  if (key.includes('redis')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#DC382D" d="M12 4l8 3.5-8 3.5-8-3.5L12 4zm-8 6.5l8 3.5 8-3.5v3l-8 3.5-8-3.5v-3zm0 5l8 3.5 8-3.5v3L12 22l-8-3.5v-3z" />
      </svg>
    );
  }

  if (key.includes('minio')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#C72E49" d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
      </svg>
    );
  }

  if (key.includes('nginx')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#009639" d="M12 2.5L20 7v10l-8 4.5L4 17V7l8-4.5z" />
        <path fill="#fff" d="M9 16V8h1.8l3.4 5V8H16v8h-1.8l-3.4-5v5H9z" />
      </svg>
    );
  }

  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#3776AB" d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5v2h3.2v.7H7.3S5 6.9 5 10.3s2 3.3 2 3.3h1.2v-1.8s-.1-2 2-2h3.4s1.9 0 1.9-1.8V4.9S15.8 3 11.9 3z" />
        <path fill="#FFD43B" d="M12.1 21c3.4 0 3.1-1.5 3.1-1.5v-2H12v-.7h4.7s2.3.3 2.3-3.1-2-3.3-2-3.3h-1.2v1.8s.1 2-2 2h-3.4s-1.9 0-1.9 1.8v3.1S8.2 21 12.1 21z" />
      </svg>
    );
  }

  if (key.includes('podman')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="#892CA0" />
      </svg>
    );
  }

  if (key.includes('harbor')) {
    return (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path fill="#60B932" d="M12 3l3 7h5l-4 4 1.5 6-5.5-3.5L6.5 20 8 14 4 10h5l3-7z" />
      </svg>
    );
  }

  if (key.includes('bash') || key.includes('shell')) {
    return <Terminal className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />;
  }

  if (key.includes('ssl') || key.includes('ssh') || key.includes('firewall')) {
    return <Lock className="h-3.5 w-3.5 shrink-0 text-blue-500" aria-hidden="true" />;
  }

  if (key.includes('dns') || key.includes('ingress') || key.includes('proxy')) {
    return <Globe className="h-3.5 w-3.5 shrink-0 text-blue-500" aria-hidden="true" />;
  }

  if (key.includes('ai')) {
    return <Cpu className="h-3.5 w-3.5 shrink-0 text-blue-500" aria-hidden="true" />;
  }

  return <Shield className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />;
}

export function TechBadge({ name }: TechBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200/90 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700/80 dark:bg-surface-800/80 dark:text-slate-200">
      <TechIcon name={name} />
      <span>{name}</span>
    </span>
  );
}
