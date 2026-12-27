"use client";

import { useState } from "react";
import { FLAGSHIPS } from "@/data/portfolio";
import Reveal from "./Reveal";

const EXPLORER = [
  {
    id: "pipeline",
    label: "Pipeline",
    kicker: "Layer 01 — Extraction",
    title: "A scraper that never misses a session",
    body: "A scheduled GitHub Action wakes after market close, pulls the complete floorsheet for the day, normalises the columns, and commits the result. No server to babysit, no vendor to pay.",
  },
  {
    id: "data",
    label: "Archive",
    kicker: "Layer 02 — Storage",
    title: "Version-controlled, human-readable data",
    body: "Every trading day lands as a dated CSV in the repository. Git history doubles as an audit log, and anyone can clone the last three years of NEPSE transactions.",
  },
  {
    id: "access",
    label: "Access",
    kicker: "Layer 03 — Distribution",
    title: "Open by default",
    body: "The archive exists because the data was already public — just locked behind paid terminals. Publishing it as CSV removes the paywall for students, journalists, and independent analysts.",
  },
  {
    id: "impact",
    label: "Impact",
    kicker: "Layer 04 — Outcome",
    title: "A floor for market research",
    body: "Broker concentration, delivery ratios, and accumulation patterns become computable by anyone. That is the difference between trading on rumour and trading on records.",
  },
];

export default function Flagships() {
  const [active, setActive] = useState(EXPLORER[0].id);
  const current = EXPLORER.find((item) => item.id === active) ?? EXPLORER[0];
  const [main, ...rest] = FLAGSHIPS;

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    const { key } = event;
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(key)) return;
    event.preventDefault();

    let next = index;
    if (key === "ArrowRight") next = (index + 1) % EXPLORER.length;
    if (key === "ArrowLeft") next = (index - 1 + EXPLORER.length) % EXPLORER.length;
    if (key === "Home") next = 0;
    if (key === "End") next = EXPLORER.length - 1;

    setActive(EXPLORER[next].id);
    const buttons = event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]',
    );
    buttons?.[next]?.focus();
  };

  return (
    <section id="flagships" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>02 / SYSTEMS</span>
        <i />
        <span>INDEX 02 — 06</span>
      </div>

      <Reveal className="section-head" delay={40}>
        <span className="section-kicker">Flagship Deployments</span>
        <h2 className="section-title">
          Built to keep running <span className="metal">without me.</span>
        </h2>
        <p className="section-desc">
          Three systems in production use: one autonomous data pipeline, one offline
          product, one native utility. All sixteen systems live in the matrix below.
        </p>
      </Reveal>

      <Reveal delay={70}>
        <article className="card flagship-main">
          <div>
            <span className="flagship-badge">
              <span aria-hidden="true">●</span> Core System · {main.status}
            </span>
            <h3 className="flagship-title">{main.name}</h3>
            <p className="flagship-desc">{main.description}</p>

            <ul className="flagship-highlights">
              {main.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <div className="metrics">
              {main.metric.map((metric) => (
                <div className="metric" key={metric.label}>
                  <div className="metric-value">{metric.value}</div>
                  <div className="metric-label">{metric.label}</div>
                </div>
              ))}
            </div>

            <div className="chips" style={{ marginTop: 16 }}>
              {main.techStack.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>

            <div className="flagship-links">
              {main.liveUrl && (
                <a
                  href={main.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link"
                >
                  Open floorsheet archive →
                </a>
              )}
              <a
                href={main.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-link card-link-muted"
              >
                View repository →
              </a>
            </div>
          </div>

          <div className="explorer">
            <div className="explorer-head">
              <span>System Anatomy</span>
              <span>04 layers</span>
            </div>
            <div className="explorer-tabs" role="tablist" aria-label="System layers">
              {EXPLORER.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`tab-${item.id}`}
                  aria-selected={active === item.id}
                  aria-controls="explorer-panel"
                  tabIndex={active === item.id ? 0 : -1}
                  className="explorer-tab"
                  onClick={() => setActive(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div
              className="explorer-panel"
              id="explorer-panel"
              role="tabpanel"
              aria-labelledby={`tab-${current.id}`}
              tabIndex={0}
            >
              <div className="explorer-kicker">{current.kicker}</div>
              <h4 className="explorer-title">{current.title}</h4>
              <p className="explorer-body">{current.body}</p>
            </div>
          </div>
        </article>
      </Reveal>

      <div className="flagship-grid">
        {rest.map((project, index) => (
          <Reveal key={project.id} delay={110 + index * 60}>
            <article className="card flagship-card">
              <div className="flagship-card-head">
                <span className="flagship-badge">
                  <span aria-hidden="true">●</span> {project.categoryLabel}
                </span>
                <span className="flagship-status">{project.status}</span>
              </div>
              <h3>{project.name}</h3>
              <p className="flagship-tagline">{project.tagline}</p>
              <p>{project.description}</p>
              <ul className="flagship-highlights">
                {project.highlights.slice(0, 2).map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="chips">
                {project.techStack.map((tech) => (
                  <span className="chip" key={tech}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flagship-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="card-link"
                  >
                    Open live app →
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-link card-link-muted"
                >
                  Source →
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
