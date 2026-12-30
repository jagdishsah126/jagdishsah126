import Image from 'next/image'
import { ExternalLink, ChevronDown, LockKeyhole, Play, Square } from 'lucide-react'
import { GithubIcon } from '@/components/icons/BrandIcons'
import type { Project } from '@/data/projects'
import { useState } from 'react'

const previews: Record<string, [string, string]> = {
  '24': ['moon.jpg', 'The Moon poetry experience'],
  '26': ['broker-flow.jpg', 'Broker flow chart in the floorsheet viewer'],
}
function Demo() {
  const [playing, set] = useState(false)
  return (
    <div>
      <button className="chip" onClick={() => set(!playing)}>
        {playing ? <Square size={16} /> : <Play size={16} />}
        {playing ? 'Stop' : 'Play'} demo
      </button>
      {playing && (
        <Image
          className="w-full mt-3 rounded-xl"
          alt="Walkthrough of the canteen billing tool"
          src="/images/projects/canteen.gif"
          width={540}
          height={940}
          unoptimized
        />
      )}
    </div>
  )
}

export default function ProjectCard({ project: p }: { project: Project }) {
  const preview = previews[p.id]
  return (
    <article className="project panel" id={'project-' + p.id}>
      {preview && (
        <Image
          unoptimized
          className="project-photo"
          width={1280}
          height={800}
          src={'/images/projects/' + preview[0]}
          alt={preview[1]}
        />
      )}
      <div className="p-5 space-y-4">
        <div className="flex justify-between gap-2 text-xs font-semibold">
          <span className="text-blue-700 dark:text-blue-300">
            {p.githubAccount ? '@' + p.githubAccount : 'Independent project'}
          </span>
          <span>{p.status}</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight">{p.title}</h2>
        <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">{p.description}</p>
        <ul className="flex flex-wrap gap-2">
          {p.techStack.map((t) => (
            <li className="tag" key={t}>
              {t}
            </li>
          ))}
        </ul>
        {p.highlights?.length && (
          <details>
            <summary className="expand">
              Project details <ChevronDown size={17} />
            </summary>
            <p className="text-sm font-medium">{p.codename}</p>
            <ul className="list-disc ml-5 mt-2 space-y-2 text-sm">
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </details>
        )}
        {p.id === '2' && <Demo />}
        <div className="flex flex-wrap gap-x-5 text-sm font-semibold">
          {p.liveUrl && (
            <a
              aria-label={(p.id === '1' ? 'Browse data' : 'Open project') + ' · ' + p.title}
              href={p.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <ExternalLink size={16} />
              {p.id === '1' ? 'Browse data' : 'Open project'}
            </a>
          )}
          {p.githubUrl ? (
            <a
              aria-label={`Source code for ${p.title}`}
              href={p.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GithubIcon className="size-4" /> Source code
            </a>
          ) : (
            <span className="flex gap-2 items-center min-h-11">
              <LockKeyhole size={16} /> No public source
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
