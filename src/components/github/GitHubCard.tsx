import { ChevronDown, ArrowUpRight } from 'lucide-react'
import type { GitHubProfile } from '@/data/github-profiles'
import { GithubIcon } from '@/components/icons/BrandIcons'

export default function GitHubCard({ profile: p }: { profile: GitHubProfile }) {
  return (
    <article className="panel p-6 space-y-4">
      <div className="flex items-center gap-4">
        <span className="p-3 rounded-xl bg-blue-50 text-blue-700 dark:bg-blue-900 dark:text-blue-200">
          <GithubIcon className="size-6" />
        </span>
        <div>
          <h2 className="text-xl font-semibold">
            <a target="_blank" rel="me noopener noreferrer" href={p.url}>
              @{p.username} <ArrowUpRight size={18} />
            </a>
          </h2>
          <p className="text-sm text-blue-700 dark:text-blue-300">{p.badge}</p>
        </div>
      </div>
      <p className="leading-relaxed text-gray-600 dark:text-gray-300">{p.bio}</p>
      <details>
        <summary className="expand">
          {p.repos.length} selected repositories <ChevronDown size={18} />
        </summary>
        <ul>
          {p.repos.map((r) => (
            <li className="py-4 border-t border-gray-200 dark:border-gray-700 text-sm" key={r.name}>
              <h3 className="font-bold text-base">
                {r.url ? (
                  <a target="_blank" rel="noopener noreferrer" href={r.url}>
                    {r.name} <ArrowUpRight size={16} />
                  </a>
                ) : (
                  r.name + ' · Private'
                )}
              </h3>
              <p className="my-2">{r.description}</p>
              <span className="tag mr-4">{r.language}</span>
              {r.liveUrl && (
                <a target="_blank" rel="noopener noreferrer" href={r.liveUrl}>
                  Open project <ArrowUpRight size={15} />
                </a>
              )}
            </li>
          ))}
        </ul>
      </details>
    </article>
  )
}
