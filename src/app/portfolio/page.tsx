'use client';

import { useState } from 'react';
import { Search, X } from 'lucide-react';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ProjectFilter, { type ProjectFilterValue } from '@/components/portfolio/ProjectFilter';
import { projects, filterProjects } from '@/data/projects';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterValue>('All');

  const [query, setQuery] = useState('');
  const filteredProjects = filterProjects(activeFilter, query);

  return (
    <main className="min-h-screen py-12 md:py-16 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">My Portfolio</h1>
        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Flagship products, NEPSE data tools, web applications and experiments across my GitHub accounts.
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-6">
        <label htmlFor="project-search" className="block text-sm font-semibold mb-2">Search projects</label>
        <div className="flex items-center gap-2 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-3">
          <Search className="size-5 text-gray-500 shrink-0" aria-hidden="true" />
          <input id="project-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, technology, or account" className="min-w-0 flex-1 py-3 bg-transparent" />
          {query && <button type="button" onClick={() => setQuery('')} className="grid place-items-center min-h-11 min-w-11" aria-label="Clear project search"><X className="size-5" /></button>}
        </div>
      </div>
      <ProjectFilter activeFilter={activeFilter} onFilterChange={setActiveFilter} />

      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6" aria-live="polite">
        Showing {filteredProjects.length} of {projects.length} projects
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-gray-500 dark:text-gray-400">
          <p>No matching projects. Try another search or category.</p>
          <button type="button" onClick={() => { setActiveFilter('All'); setQuery(''); }} className="mt-4 min-h-11 rounded-lg border border-blue-500 px-4 text-blue-700 dark:text-blue-300 font-medium">Reset filters</button>
        </div>
      )}
    </main>
  );
}
