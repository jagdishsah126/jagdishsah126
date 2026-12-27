"use client";

import { useMemo, useState } from "react";
import { FILTERS, PROJECTS } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Matrix() {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    const active = FILTERS.find((item) => item.id === filter);
    if (!active || active.id === "all") return PROJECTS;
    return PROJECTS.filter((project) => active.match.includes(project.category));
  }, [filter]);

  return (
    <section id="matrix" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>03 / MATRIX</span>
        <i />
        <span>INDEX 03 — 06</span>
      </div>

      <Reveal className="section-head" delay={40}>
        <span className="section-kicker">Engineering Index</span>
        <h2 className="section-title">
          Sixteen systems, <span className="metal">one orbit.</span>
        </h2>
        <p className="section-desc">
          Data pipelines, offline apps, native tools, and experiments — each built to
          solve a real problem and mapped to its own place in the system.
        </p>
      </Reveal>

      <div className="matrix-head">
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((item) => {
            const count =
              item.id === "all"
                ? PROJECTS.length
                : PROJECTS.filter((project) => item.match.includes(project.category)).length;
            return (
              <button
                key={item.id}
                type="button"
                className="filter"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className="filter-count">{count}</span>
              </button>
            );
          })}
        </div>
        <p className="matrix-count" aria-live="polite">
          Showing {visible.length} of {PROJECTS.length} systems
        </p>
      </div>

      <div className="bento">
        {visible.map((project, index) => (
          <Reveal as="article" key={project.id} delay={index * 45} className="card bento-card">
            <div className="bento-top">
              <span className="bento-cat">{project.categoryLabel}</span>
              <span className="bento-id">
                {project.codename.toUpperCase()} / {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="bento-title">{project.name}</h3>
            <p className="bento-tagline">{project.tagline}</p>
            <p className="bento-desc">{project.description}</p>

            <ul className="bento-highlights">
              {project.highlights.slice(0, 2).map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="bento-meta">
              <span className="bento-account">@{project.githubAccount}</span>
              <span className="bento-status">
                <span className="status-dot" aria-hidden="true" />
                {project.status}
              </span>
            </div>

            <div className="bento-foot">
              <div className="chips">
                {project.techStack.slice(0, 3).map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span className="chip">+{project.techStack.length - 3}</span>
                )}
              </div>
              <div className="bento-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bento-link"
                    aria-label={`Open live ${project.name}`}
                  >
                    Live ↗
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-link bento-link-gold"
                  aria-label={`View ${project.name} source on GitHub`}
                >
                  Source →
                </a>
              </div>
            </div>
          </Reveal>
        ))}

        {visible.length === 0 && <p className="empty">No systems in this orbit.</p>}
      </div>
    </section>
  );
}
