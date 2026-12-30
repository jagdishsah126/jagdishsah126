import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bot,
  Briefcase,
  Code2,
  Database,
  ExternalLink,
  GraduationCap,
  LineChart,
  Sparkles,
} from 'lucide-react';
import { githubProfiles } from '@/data/github-profiles';
import { projects } from '@/data/projects';
import { NEPSE, PERSONAL } from '@/data/site';

const NOW_ITEMS = [
  { label: 'Academics', value: PERSONAL.nowStatus.academics, icon: GraduationCap },
  { label: 'Building', value: PERSONAL.nowStatus.building, icon: Code2 },
  { label: 'Exploring', value: PERSONAL.nowStatus.exploring, icon: Bot },
  { label: 'Trading', value: PERSONAL.nowStatus.trading, icon: LineChart },
];

export default function Highlights() {
  const flagshipProjects = projects.filter((project) => project.featured);

  return (
    <div className="max-w-6xl mx-auto px-4 pb-16 space-y-16">
      {/* Now */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">What I&apos;m doing now</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">A quick snapshot of current work and study.</p>
          </div>
          <Link href="/about" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            More about me <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {NOW_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm"
              >
                <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 mb-2">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <h3 className="text-xs font-semibold uppercase tracking-wider">{item.label}</h3>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{item.value}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Flagship projects */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">Flagship projects</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Open pipelines, offline-first tools and privacy-focused products.</p>
          </div>
          <Link href="/portfolio" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            All {projects.length} projects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {flagshipProjects.map((project) => (
            <article
              key={project.id}
              className="p-6 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{project.title}</h3>
                  {project.codename && (
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mt-0.5">{project.codename}</p>
                  )}
                </div>
                {project.githubAccount && (
                  <span className="text-xs px-2 py-1 rounded bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 whitespace-nowrap">
                    @{project.githubAccount}
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 mt-auto">
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1.5">
                    <ExternalLink className="w-4 h-4" /> Live / Data
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4" /> Source
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GitHub dimensions */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">The {githubProfiles.length} GitHub dimensions</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Work is intentionally separated by purpose across {githubProfiles.length} focused accounts.</p>
          </div>
          <Link href="/github" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            Explore accounts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {githubProfiles.map((profile) => (
            <a
              key={profile.username}
              href={profile.url}
              target="_blank"
              rel="me noopener noreferrer"
              className="p-4 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm hover:border-blue-300 dark:hover:border-blue-700 hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="w-4 h-4 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                <h3 className="text-sm font-bold text-gray-900 dark:text-white">@{profile.username}</h3>
              </div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-1">{profile.role}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{profile.focus}</p>
            </a>
          ))}
        </div>
      </section>

      {/* NEPSE framework */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">NEPSE framework</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-1">{NEPSE.tradingStyle}</p>
          </div>
          <Link href="/about#nepse" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            How I read the market <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {NEPSE.philosophyPoints.map((point, idx) => {
            const Icon = [Database, LineChart, Sparkles, Code2][idx] ?? Sparkles;
            return (
              <div
                key={point.title}
                className="p-5 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm flex gap-4"
              >
                <div className="w-10 h-10 shrink-0 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1">{point.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{point.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
