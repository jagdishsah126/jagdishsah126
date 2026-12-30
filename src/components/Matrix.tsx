"use client";

import { useEffect, useRef, useState } from "react";
import { FILTERS, PROJECTS } from "@/data/portfolio";

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[_.-]+/g, " ")
    .trim();
const entries = PROJECTS.map((project, index) => ({
  project,
  number: String(index + 1).padStart(2, "0"),
  text: normalize(
    [
      project.name,
      project.id,
      project.codename,
      project.categoryLabel,
      project.githubAccount,
      project.tagline,
      project.description,
      ...project.techStack,
      ...project.highlights,
    ].join(" "),
  ),
}));

export default function Matrix() {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const words = normalize(query).split(/\s+/);
  const matches = entries.filter(({ text }) => words.every((word) => text.includes(word)));
  const groups = FILTERS.map((item) => ({
    ...item,
    results:
      item.id === "all"
        ? matches
        : matches.filter(({ project }) => item.match.includes(project.category)),
  }));
  const visible = groups.find((item) => item.id === filter)!.results;

  function reset() {
    setFilter("all");
    setQuery("");
  }

  useEffect(() => {
    let frame = 0;
    function reveal() {
      const id = location.hash.slice(1);
      if (!PROJECTS.some((project) => project.id === id)) return;
      reset();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const item = document.getElementById(id);
        if (item instanceof HTMLDetailsElement) {
          item.open = true;
          item.scrollIntoView({ block: "start" });
        }
      });
    }
    function shortcut(e: KeyboardEvent) {
      if (
        e.key !== "/" ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.isComposing ||
        document.querySelector("dialog[open]") ||
        (e.target instanceof HTMLElement &&
          e.target.closest("input, textarea, select, [contenteditable]"))
      )
        return;
      e.preventDefault();
      search.current?.focus({ preventScroll: true });
      search.current?.scrollIntoView({ block: "center" });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    window.addEventListener("keydown", shortcut);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", reveal);
      window.removeEventListener("keydown", shortcut);
    };
  }, []);

  return (
    <section id="matrix" className="section shell" data-banna-skip="">
      <div className="rule" aria-hidden="true">
        <span>03 / MATRIX</span>
        <i />
        <span>INDEX 03 — 06</span>
      </div>
      <div className="matrix-top">
        <h2 className="section-title">
          Project <span className="metal">matrix.</span>
        </h2>
        <label className="project-search">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            ref={search}
            aria-label="Search projects"
            type="search"
            placeholder="Project, tool or language"
            value={query}
            aria-keyshortcuts="/"
            aria-controls="project-list"
            onChange={(event) => setQuery(event.target.value)}
          />
          {!query && <kbd aria-hidden="true">/</kbd>}
        </label>
      </div>
      <div className="matrix-head">
        <div className="filters" role="group" aria-label="Filter projects">
          {groups.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label} <span className="filter-count">{item.results.length}</span>
            </button>
          ))}
        </div>
        <p className="matrix-count" role="status">
          {visible.length} of {PROJECTS.length} projects
        </p>
      </div>
      <div className="project-list" id="project-list">
        {visible.map(({ project, number }) => (
          <details key={project.id} id={project.id} className="project-row">
            <summary>
              <span className="project-number">{number}</span>
              <span className="project-intro">
                <strong>{project.name}</strong>
                <span>{project.tagline}</span>
              </span>
              <span className="project-kind">{project.categoryLabel}</span>
              <span className="project-expand" aria-hidden="true">
                +
              </span>
            </summary>
            <div className="project-body">
              <p>{project.description}</p>
              <ul className="flagship-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="chips">
                {project.techStack.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="project-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    {project.id === "nepse-floorsheet" ? "Browse data" : "Live project"} ↗
                  </a>
                )}
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    Source code ↗
                  </a>
                ) : (
                  <span>Private repository</span>
                )}
                <a href={"#" + project.id} className="card-link card-link-muted">
                  Permalink #
                </a>
              </div>
            </div>
          </details>
        ))}
        {!visible.length && (
          <div className="empty">
            No projects match these filters.
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                reset();
                search.current?.focus();
              }}
            >
              Reset search
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
