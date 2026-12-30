'use client';

import { projects, projectCategories, type ProjectCategory } from '@/data/projects';

export type ProjectFilterValue = 'All' | ProjectCategory;

interface ProjectFilterProps {
  activeFilter: ProjectFilterValue;
  onFilterChange: (filter: ProjectFilterValue) => void;
}

const FILTERS: ProjectFilterValue[] = ['All', 'web', 'data', 'tool', 'creative'];

export default function ProjectFilter({ activeFilter, onFilterChange }: ProjectFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 pb-4 mb-4" role="group" aria-label="Filter projects by category">
      {FILTERS.map((filter) => {
        const count =
          filter === 'All'
            ? projects.length
            : projects.filter((project) => project.category === filter).length;
        const active = activeFilter === filter;

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            aria-pressed={active}
            className={`min-h-11 px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
              active
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
            }`}
          >
            {projectCategories[filter]}
            <span className={`ml-1.5 text-xs ${active ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'}`}>
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
