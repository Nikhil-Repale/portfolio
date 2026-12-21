import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Layers, Wrench } from 'lucide-react';
import { primaryProjects } from '../data/projects';
import { ArchitectureDiagramCard } from '../components/ArchitectureDiagramCard';
import { TechBadge } from '../components/TechBadge';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = primaryProjects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="card-surface p-8 text-center">
        <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Project Not Found</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested project could not be located.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:underline dark:text-blue-400"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
          {project.title}
        </h1>
      </div>

      {/* 1. Project Overview & 2. Technology Stack */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card-surface space-y-3 p-6 lg:col-span-2">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            1. Project Overview
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {project.overview}
          </p>
        </section>

        <aside className="card-surface space-y-3 p-6">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white">
            <Layers className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h2>2. Technology Stack</h2>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <TechBadge key={tech} name={tech} />
            ))}
          </div>
        </aside>
      </div>

      {/* 3. My Responsibilities */}
      <section className="card-surface space-y-3 p-6">
        <h2 className="text-base font-semibold text-slate-900 dark:text-white">
          3. My Responsibilities
        </h2>
        <ul className="grid gap-2 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
          {project.responsibilities.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 4. Technical Challenges and Solutions */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Wrench className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            4. Technical Challenges and Solutions
          </h2>
        </div>

        <div className="space-y-4">
          {project.challenges.map((ch) => (
            <article key={ch.title} className="card-surface space-y-2.5 p-6">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{ch.title}</h3>
              <div className="grid gap-3 text-xs leading-relaxed sm:text-sm md:grid-cols-2">
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Problem: </strong>
                  {ch.problem}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Investigation: </strong>
                  {ch.investigation}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Action Taken: </strong>
                  {ch.action}
                </p>
                <p className="text-slate-700 dark:text-slate-300">
                  <strong className="text-blue-700 dark:text-blue-400">Result: </strong>
                  {ch.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Architecture Diagram */}
      {project.diagramId && (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            5. Architecture Diagram
          </h2>
          <ArchitectureDiagramCard variant={project.diagramId} />
        </section>
      )}
    </div>
  );
}
