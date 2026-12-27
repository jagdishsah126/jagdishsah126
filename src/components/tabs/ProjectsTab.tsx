"use client";

import React, { useState } from "react";
import {
  ProjectBody,
  isProjectComet,
  isProjectMoon,
  isProjectPlanet,
} from "../../types";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../../data/portfolioData";
import { playClickSound } from "../../utils/audio";
import {
  FolderGit2,
  ExternalLink,
  Github,
  Sparkles,
  Layers,
  Search,
  X,
} from "lucide-react";

interface ProjectsTabProps {
  onSelectProject: (project: ProjectBody) => void;
}

const FILTERS = [
  { id: "all", label: `All Bodies (${ALL_PROJECT_BODIES.length})` },
  { id: "planets", label: `Planets (${PORTFOLIO_DATA.planets.length})` },
  { id: "moons", label: `Moons (${PORTFOLIO_DATA.moons.length})` },
  { id: "comets", label: `Comets (${PORTFOLIO_DATA.comets.length})` },
  { id: "flagship", label: "Flagship / CV" },
  { id: "data", label: "NEPSE & Data" },
  { id: "web", label: "Web & PWA" },
  { id: "system", label: "System Utilities" },
  { id: "academic", label: "Academic & Creative" },
];

function getBodyRelationship(body: ProjectBody): string {
  if (isProjectPlanet(body)) return `Solar Orbit #${body.solarIndex}`;
  if (isProjectMoon(body)) {
    const parent = PORTFOLIO_DATA.planets.find((planet) => planet.id === body.parentPlanetId);
    return `Moon of ${parent?.name ?? "a planet"}`;
  }
  if (isProjectComet(body)) return `Comet • ${body.cometName}`;
  return "";
}

export default function ProjectsTab({ onSelectProject }: ProjectsTabProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = ALL_PROJECT_BODIES.filter((body) => {
    // Celestial type / category match
    let matchesCategory = true;
    if (selectedFilter === "planets") matchesCategory = isProjectPlanet(body);
    else if (selectedFilter === "moons") matchesCategory = isProjectMoon(body);
    else if (selectedFilter === "comets") matchesCategory = isProjectComet(body);
    else if (selectedFilter === "flagship") matchesCategory = Boolean(body.isFlagship);
    else if (selectedFilter === "data") matchesCategory = body.category === "data";
    else if (selectedFilter === "web") matchesCategory = body.category === "web";
    else if (selectedFilter === "system")
      matchesCategory = body.category === "system" || body.category === "extension";
    else if (selectedFilter === "academic")
      matchesCategory = body.category === "academic" || body.category === "creative";

    // Search query match
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      body.name.toLowerCase().includes(q) ||
      body.tagline.toLowerCase().includes(q) ||
      body.techStack.some((tech) => tech.toLowerCase().includes(q)) ||
      body.codename.toLowerCase().includes(q) ||
      getBodyRelationship(body).toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const resetFilters = () => {
    playClickSound();
    setSelectedFilter("all");
    setSearchQuery("");
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-3">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>The {ALL_PROJECT_BODIES.length} Celestial Projects</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3">
          Engineering &amp; <span className="cosmic-gradient-text">Project Constellation</span>
        </h1>
        <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Every project is built to solve an authentic friction point—from autonomous NEPSE floorsheet
          archiving to offline hostel mess management, Linux desktop utilities, lunar poetry, and
          warp-drive exploration.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        {/* Category Pills */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-1.5 p-1 rounded-xl bg-space-card/70 border border-white/10 backdrop-blur-md"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={selectedFilter === f.id}
              onClick={() => {
                playClickSound();
                setSelectedFilter(f.id);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                selectedFilter === f.id
                  ? "bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 font-semibold shadow-sm"
                  : "border border-transparent text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-64 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            id="project-search"
            type="search"
            aria-label="Search projects"
            placeholder="Search tech or project..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-9 py-2 rounded-xl bg-space-card/70 border border-white/10 text-xs font-mono text-slate-200 placeholder-slate-400 focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 backdrop-blur-md [&::-webkit-search-cancel-button]:hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear project search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Result count for assistive tech */}
      <p className="sr-only" role="status" aria-live="polite">
        Showing {filteredProjects.length} of {ALL_PROJECT_BODIES.length} celestial projects.
      </p>

      {filteredProjects.length === 0 ? (
        <div className="cosmic-glass p-10 text-center">
          <FolderGit2 className="w-8 h-8 text-slate-500 mx-auto mb-3" />
          <h2 className="text-base font-bold text-white mb-1">No projects match this signal</h2>
          <p className="text-xs text-slate-400 mb-4">
            Try another search term or clear the active filter to see all celestial bodies.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-xs font-mono font-semibold text-cyan-300 transition-all"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear filters</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((body) => (
            <article
              key={body.id}
              onClick={() => {
                playClickSound();
                onSelectProject(body);
              }}
              className="cosmic-glass p-6 flex flex-col justify-between cursor-pointer group hover:border-cyan-400/40 transition-all hover:-translate-y-1"
            >
              <div>
                {/* Celestial Badge & Status */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    style={{ color: body.color }}
                    className="text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-1.5 leading-snug"
                  >
                    <Sparkles className="w-3.5 h-3.5 shrink-0" />
                    {body.codename}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-300 whitespace-nowrap">
                    {body.status}
                  </span>
                </div>

                {/* Title & Relationship */}
                <h2 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors break-words">
                  {body.name}
                </h2>
                <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-300/80 mb-2">
                  {getBodyRelationship(body)}
                </p>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed mb-4">
                  {body.tagline}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {body.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    playClickSound();
                    onSelectProject(body);
                  }}
                  aria-label={`Inspect ${body.name} architecture`}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-200 flex items-center gap-1 text-left"
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>Inspect Architecture</span>
                </button>

                <div className="flex items-center gap-1.5 shrink-0" onClick={(e) => e.stopPropagation()}>
                  {body.liveUrl && (
                    <a
                      href={body.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live app for ${body.name}`}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-all"
                      title="Open Live App"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {body.githubUrl && (
                    <a
                      href={body.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View GitHub repository for ${body.name}`}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-all"
                      title="View GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
