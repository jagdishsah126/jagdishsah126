'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import ProjectCard from '@/components/portfolio/ProjectCard'
import ProjectFilter, { type ProjectFilterValue } from '@/components/portfolio/ProjectFilter'
import { projects, filterProjects } from '@/data/projects'

export default function PortfolioPage() {
  const [filter, setFilter] = useState<ProjectFilterValue>('All')
  const [query, setQuery] = useState('')
  const [live, setLive] = useState(false)
  const matches = filterProjects('All', query).filter((p) => !live || p.liveUrl)
  const visible = matches.filter((p) => filter === 'All' || p.category === filter)
  const reset = () => {
    setFilter('All')
    setLive(false)
    setQuery('')
  }

  return (
    <main className="min-h-screen py-12 md:py-16 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-9">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Project portfolio</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          From campus utilities to market data pipelines and creative experiments.
        </p>
      </div>
      <div className="search-controls">
        <label className="search">
          <Search size={20} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Project, skill or account"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label className="flex gap-2 items-center cursor-pointer min-h-11">
          <input
            type="checkbox"
            className="size-5"
            checked={live}
            onChange={(e) => setLive(e.target.checked)}
          />{' '}
          With live links
        </label>
      </div>
      <ProjectFilter activeFilter={filter} onFilterChange={setFilter} matches={matches} />
      <div className="flex justify-between items-center min-h-12 text-sm mb-4">
        <p role="status">
          Showing {visible.length} of {projects.length} projects
        </p>
        {(filter !== 'All' || query || live) && (
          <button className="chip" onClick={reset}>
            Clear filters
          </button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {visible.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      {!visible.length && (
        <p className="text-center py-16">No matches. Try a different technology or clear the filters.</p>
      )}
    </main>
  )
}
