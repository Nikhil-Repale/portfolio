import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { profileData } from '../data/profile';
import { skillCategories } from '../data/skills';
import { experienceEntries } from '../data/experience';
import { otherProjects, primaryProjects } from '../data/projects';
import { certificationsData } from '../data/certifications';
import { assetUrl } from '../utils/assets';
import { TechBadge } from '../components/TechBadge';

export function HomePage() {
  const resumeHref = assetUrl(profileData.resume.filePath);

  return (
    <div className="space-y-12">
      {/* 1. Home / Hero */}
      <section id="home" className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-12">
        <div className="order-2 space-y-4 lg:order-1 lg:col-span-7">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-700 dark:text-blue-300">
            <span>{profileData.currentDesignation}</span>
            <span aria-hidden="true">•</span>
            <span>{profileData.company}</span>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              {profileData.name}
            </h1>
            <p className="text-lg font-semibold text-blue-600 dark:text-blue-400 sm:text-xl">
              {profileData.title}
            </p>
            <p className="max-w-2xl pt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {profileData.intro}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600 dark:text-slate-300 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>{profileData.experienceDisplay}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <span>{profileData.location}</span>
            </span>
          </div>

          {/* Compact Certification Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-surface-900 dark:text-slate-200">
              <Award className="h-3.5 w-3.5 text-amber-500" />
              <span>AWS Certified Solutions Architect – Associate</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-surface-900 dark:text-slate-200">
              <Award className="h-3.5 w-3.5 text-red-500" />
              <span>Red Hat Certified System Administrator (RHCSA)</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <span>View Projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href={resumeHref}
              download={profileData.resume.fileName}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-surface-900 dark:text-slate-100 dark:hover:bg-surface-800"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-blue-500/40 hover:text-blue-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-blue-400"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
          <img
            src={assetUrl(profileData.profileImage)}
            alt="Nikhil Repale — CloudOps and DevOps Engineer"
            decoding="async"
            className="h-[220px] w-[220px] object-contain md:h-[280px] md:w-[280px] lg:h-[360px] lg:w-[360px]"
          />
        </div>
      </section>

      {/* 2. About Me */}
      <section id="about" className="scroll-mt-24 space-y-3">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            About Me
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Engineering Background
          </h2>
        </div>
        <div className="card-surface space-y-3 p-5 sm:p-6">
          {profileData.aboutParagraphs.map((paragraph) => (
            <p key={paragraph} className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* 3. Technical Skills */}
      <section id="skills" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Capabilities
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Technical Skills
          </h2>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.id} className="card-surface p-4">
              <h3 className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-white">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {category.technologies.map((tech) => (
                  <TechBadge key={tech} name={tech} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Professional Experience */}
      <section id="experience" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Career Timeline
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Professional Experience
          </h2>
        </div>

        <div className="relative space-y-4 before:absolute before:left-4 before:top-2 before:hidden before:h-[calc(100%-1rem)] before:w-px before:bg-slate-200 dark:before:bg-slate-800 md:before:block">
          {experienceEntries.map((entry) => (
            <article key={entry.id} className="relative md:pl-10">
              <span className="absolute left-2.5 top-6 hidden h-3 w-3 rounded-full border-2 border-blue-600 bg-white dark:border-blue-400 dark:bg-[#080d18] md:block" />
              <div className="card-surface p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200/80 pb-3 dark:border-slate-800">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                        {entry.role}
                      </h3>
                      <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-700 dark:text-blue-300">
                        {entry.employmentType}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {entry.company}
                    </p>
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 md:text-right">
                    <p className="inline-flex items-center gap-1.5 font-medium text-slate-800 dark:text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                      {entry.period}
                    </p>
                    <p className="mt-0.5">{entry.location}</p>
                  </div>
                </div>

                <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300 sm:text-sm">
                  {entry.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-slate-200/80 pt-3 dark:border-slate-800">
                  {entry.technologies.map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Projects */}
      <section id="projects" className="scroll-mt-24 space-y-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Selected Work
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Professional Projects
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {primaryProjects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.slug}`}
              className="card-interactive flex flex-col justify-between p-5"
            >
              <div>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <FolderGit2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.shortOverview}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.mainStack.slice(0, 4).map((tech) => (
                    <TechBadge key={tech} name={tech} />
                  ))}
                </div>
              </div>

              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                <span>View Project Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </Link>
          ))}
        </div>

        <div className="space-y-3 pt-1">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Other Professional Projects
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {otherProjects.map((item) => (
              <div key={item.id} className="card-surface p-4">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.summary}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {item.techStack.map((t) => (
                    <TechBadge key={t} name={t} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Certifications */}
      <section id="certifications" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Credentials
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Certifications
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {certificationsData.map((cert) => (
            <div key={cert.id} className="card-surface flex items-start gap-4 p-5">
              {cert.image ? (
                <img
                  src={assetUrl(cert.image)}
                  alt={cert.name}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-lg border border-slate-200 object-cover dark:border-slate-800"
                />
              ) : (
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-lg border border-slate-200 bg-blue-500/10 text-blue-600 dark:border-slate-800 dark:text-blue-400">
                  <Award className="h-6 w-6" />
                  <span className="mt-1 text-[11px] font-bold">{cert.shortName}</span>
                </div>
              )}
              <div className="space-y-1">
                <p className="text-xs font-medium text-blue-600 dark:text-blue-400">{cert.issuer}</p>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                  {cert.name}
                </h3>
                {cert.issueDate && (
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Issued: {cert.issueDate}
                    {cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                  </p>
                )}
                <ul className="space-y-1 pt-1 text-xs text-slate-600 dark:text-slate-300">
                  {cert.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-1.5">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Contact */}
      <section id="contact" className="scroll-mt-24 space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Get in Touch
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Contact &amp; Resume
          </h2>
        </div>

        <div className="card-surface grid gap-5 p-5 sm:p-6 md:grid-cols-12">
          <div className="grid gap-3 sm:grid-cols-2 md:col-span-8">
            <a
              href={`mailto:${profileData.email}`}
              className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-surface-950/40"
            >
              <Mail className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div className="min-w-0">
                <span className="block text-[11px] text-slate-500">Email</span>
                <span className="block truncate font-medium text-slate-900 dark:text-white">
                  {profileData.email}
                </span>
              </div>
            </a>

            <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 text-sm dark:border-slate-800 dark:bg-surface-950/40">
              <MapPin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="block text-[11px] text-slate-500">Location</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {profileData.location}
                </span>
              </div>
            </div>

            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-surface-950/40"
            >
              <Linkedin className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="block text-[11px] text-slate-500">LinkedIn</span>
                <span className="font-medium text-slate-900 dark:text-white">
                  nikhil-repale-0009b2233
                </span>
              </div>
            </a>

            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-slate-200 p-3.5 text-sm transition-colors hover:border-blue-500/40 dark:border-slate-800 dark:bg-surface-950/40"
            >
              <Github className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div>
                <span className="block text-[11px] text-slate-500">GitHub</span>
                <span className="font-medium text-slate-900 dark:text-white">Nikhil-Repale</span>
              </div>
            </a>
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-4 dark:border-slate-800 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Resume</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Download a PDF copy of my resume.
              </p>
            </div>
            <a
              href={resumeHref}
              download={profileData.resume.fileName}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <Download className="h-4 w-4" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
