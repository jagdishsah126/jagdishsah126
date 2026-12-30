'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/icons/BrandIcons';
import type { GitHubProfile } from '@/data/github-profiles';

interface GitHubCardProps {
  profile: GitHubProfile;
  index: number;
}

const LANGUAGE_COLORS: Record<string, string> = {
  Python: 'bg-blue-500',
  TypeScript: 'bg-sky-500',
  JavaScript: 'bg-yellow-400',
  HTML: 'bg-orange-500',
  CSS: 'bg-purple-500',
  Markdown: 'bg-slate-400',
  'Jupyter Notebook': 'bg-orange-400',
};

export default function GitHubCard({ profile, index }: GitHubCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 4) * 0.08 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 overflow-hidden flex flex-col"
    >
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden shrink-0 relative">
              {profile.avatarUrl ? (
                <Image
                  src={profile.avatarUrl}
                  alt={`${profile.username} avatar`}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400" aria-hidden="true">
                  <GithubIcon className="w-8 h-8" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">{profile.displayName}</h2>
              <a href={profile.url} target="_blank" rel="me noopener noreferrer" className="text-blue-600 dark:text-blue-400 text-sm hover:underline">
                @{profile.username}
              </a>
            </div>
          </div>
          <a
            href={profile.url}
            target="_blank"
            rel="me noopener noreferrer"
            className="text-xs flex items-center gap-1 min-h-10 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded transition-colors shrink-0"
          >
            View Profile <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300">
            {profile.role}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">{profile.focus}</span>
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{profile.bio}</p>
      </div>

      <div className="p-6 flex-grow bg-gray-50/50 dark:bg-gray-800/50">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <BookOpen size={16} /> Notable Repositories
        </h3>
        <div className="space-y-3">
          {profile.repos.map((repo) => (
            <div key={repo.name} className="group">
              <div className="flex items-start justify-between gap-3">
                <h4 className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  <a href={repo.url} target="_blank" rel="noopener noreferrer" className="group-hover:underline">
                    {repo.name}
                  </a>
                </h4>
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 shrink-0"
                  >
                    Live <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                {repo.description}
              </p>
              <div className="flex items-center gap-1.5 mt-2">
                <span className={`w-2.5 h-2.5 rounded-full ${LANGUAGE_COLORS[repo.language] ?? 'bg-gray-400'}`}></span>
                <span className="text-xs text-gray-500 dark:text-gray-400">{repo.language}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
