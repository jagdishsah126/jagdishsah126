"use client";

import { type PointerEvent, useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Binoculars,
  Link2,
  LockKeyhole,
  Plus,
  Search,
  Shuffle,
} from "lucide-react";
import { ALL_PROJECT_BODIES } from "../../data/portfolioData";
import type { ProjectCategory } from "../../types";
import brokerFlow from "../../../profile/broker-flow.jpg";
import moon from "../../../profile/moon.jpg";

const categories: Record<ProjectCategory, string> = {
  data: "Markets",
  web: "Web",
  system: "Desktop",
  creative: "Creative",
  extension: "Extensions",
  academic: "Coursework",
};

const previews = new Map([
  [
    "floorsheet-visual",
    {
      image: brokerFlow,
      alt: "Cumulative shares by broker over 60 trading days",
    },
  ],
  [
    "the-moon",
    { image: moon, alt: "Opening scene of the interactive poem The Lit Side" },
  ],
]);

// Each illustrated sheet has two columns and three rows. Keep art tied to IDs
// so filtering and reordering the catalogue never change a project's scene.
const scenes: Record<string, [number, string, boolean?]> = {
  "nepse-floorsheet": [0, "Stag", true],
  "canteen-pwa": [1, "Forest tea house"],
  "project-zara": [2, "Red panda", true],
  "insta-analyzer": [3, "Kingfisher", true],
  "nepse-data": [4, "Rice terraces"],
  "my-nepse-diary": [5, "Pressed flowers"],
  "nepal-mobile-store": [6, "Village market"],
  "merge-conflict-love": [7, "Cranes", true],
  "linux-data-monitor": [8, "Owl", true],
  vedetta: [9, "Snow leopard", true],
  "nepse-smc-dashboard": [10, "Waterfall"],
  "the-moon": [11, "Moonlit lake"],
  "md-file-reader": [12, "Enchanted book"],
  "wrc-canteen-admin": [13, "Mountain tea"],
  "floorsheet-visual": [14, "Forest river"],
  "nepse-ai-intelligence": [15, "Peacock", true],
  "warp-drive": [16, "Star trails"],
};

function tilt(event: PointerEvent<HTMLButtonElement>) {
  if (
    event.pointerType !== "mouse" ||
    !matchMedia("(prefers-reduced-motion: no-preference)").matches
  )
    return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width - 0.5;
  const y = (event.clientY - box.top) / box.height - 0.5;
  card.style.setProperty(
    "--tilt",
    `rotateX(${-y * 10}deg) rotateY(${x * 12}deg)`,
  );
  card.style.setProperty("--light", `${50 + x * 100}% ${50 + y * 100}%`);
}

const projects = ALL_PROJECT_BODIES.map((project) => ({
  ...project,
  keywords: [
    scenes[project.id]?.[1],
    project.name,
    categories[project.category],
    project.id.replace(/-/g, " "),
    project.githubUrl?.split("/").pop(),
    project.tagline,
    project.description,
    project.codename,
    ...project.techStack,
  ]
    .join(" ")
    .toLowerCase(),
}));

export default function ProjectIndex({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const Heading = standalone ? "h1" : "h2";
  const words = query.toLowerCase().trim().split(/\s+/);
  const visible = projects.filter(
    (p) =>
      (filter === "All" ||
        categories[p.category] === filter ||
        (filter === "Wildlife" && scenes[p.id]?.[2]) ||
        (filter === "Featured" && p.isFlagship)) &&
      words.every((word) => p.keywords.includes(word)),
  );

  // Shared links must also work on first load, after back/forward and across routes.
  useEffect(() => {
    function revealHash() {
      const id = window.location.hash.slice(1);
      if (!projects.some((p) => p.id === id)) return;
      setQuery("");
      setFilter("All");
      setOpen(id);
      setCopyMessage("");
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ block: "start" }),
      );
    }
    revealHash();
    window.addEventListener("hashchange", revealHash);
    return () => window.removeEventListener("hashchange", revealHash);
  }, []);

  function select(id: string) {
    setOpen(id);
    setCopyMessage("");
    const url = new URL(window.location.href);
    if (id || projects.some((p) => p.id === url.hash.slice(1))) {
      url.hash = id || "work";
      window.history.replaceState(window.history.state, "", url);
    }
  }

  function toggle(id: string) {
    if (id === open) {
      select("");
      return;
    }
    select(id);
    // Collapsing an earlier, taller row can move the new selection offscreen.
    requestAnimationFrame(() => {
      const button = document.getElementById(id);
      if (!button) return;
      const bounds = button.getBoundingClientRect();
      if (bounds.top < 0 || bounds.bottom > window.innerHeight - 150) {
        button.scrollIntoView({ block: "start" });
      }
    });
  }

  async function copyLink(id: string) {
    const url = new URL(`/projects/#${id}`, window.location.origin);
    try {
      await navigator.clipboard.writeText(url.href);
      setCopyMessage("Project link copied.");
    } catch {
      setCopyMessage(`Copy this link manually — ${url.href}`);
    }
  }

  function surprise() {
    const choices = visible.filter((project) => project.id !== open);
    const list = choices.length ? choices : visible;
    const next = list[Math.floor(Math.random() * list.length)];
    if (!next) return;
    select(next.id);
    requestAnimationFrame(() => {
      const button = document.getElementById(next.id);
      button?.focus({ preventScroll: true });
      button?.scrollIntoView({ block: "start" });
    });
  }

  return (
    <section id="work" aria-labelledby="project-heading">
      <div className="sheet">
        <p className="kicker garden-title">Things I’ve built</p>
        <div className="index-title">
          <Heading id="project-heading" className="display">
            Project <em>garden</em>{" "}
            <sup aria-hidden="true">{projects.length}</sup>
          </Heading>
          <button
            className="shuffle"
            onClick={surprise}
            disabled={!visible.length}
          >
            <Shuffle size={17} /> Surprise me
          </button>
        </div>
        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter projects">
            {["All", "Featured", "Wildlife", ...Object.values(categories)].map(
              (label) => (
                <button
                  key={label}
                  aria-pressed={filter === label}
                  onClick={() => {
                    setFilter(label);
                    select("");
                  }}
                >
                  {label === "Wildlife" && (
                    <Binoculars size={16} aria-hidden="true" />
                  )}{" "}
                  {label}
                </button>
              ),
            )}
          </div>
          <label className="project-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search projects"
              aria-label="Search projects and technologies"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                select("");
              }}
            />
          </label>
        </div>
        <p className="result-count" role="status">
          {visible.length !== projects.length &&
            `Showing ${visible.length} of ${projects.length} projects`}
        </p>
        {!visible.length && (
          <div className="empty">
            <p>No projects match those filters.</p>
            <button
              className="text-link"
              onClick={() => {
                setQuery("");
                setFilter("All");
              }}
            >
              Clear search and filters
            </button>
          </div>
        )}
        <div className="canopy">
          {visible.map((p) => {
            const [tile, subject, wildlife] = scenes[p.id] ?? [17, "Butterfly"];
            const active = p.id === open;
            const preview = previews.get(p.id);
            return (
              <div className="entry" key={p.id}>
                <button
                  className="entry-title"
                  id={p.id}
                  aria-expanded={active}
                  aria-controls={`details-${p.id}`}
                  onPointerMove={tilt}
                  onPointerLeave={(event) => {
                    event.currentTarget.style.removeProperty("--tilt");
                    event.currentTarget.style.removeProperty("--light");
                  }}
                  onClick={() => toggle(p.id)}
                >
                  <span className="habitat" aria-hidden="true">
                    <Image
                      src={`/trail-${Math.floor(tile / 6)}.webp`}
                      width={1254}
                      height={1254}
                      alt=""
                      unoptimized
                      style={{
                        left: tile % 2 ? "-101%" : "0%",
                        top: -Math.floor((tile % 6) / 2) * 101 + "%",
                      }}
                    />
                    <span className="category">{categories[p.category]}</span>
                    {wildlife && <span className="species">{subject}</span>}
                  </span>
                  <span className="caption">
                    <span>{p.name}</span>
                    <Plus size={22} aria-hidden="true" />
                  </span>
                </button>
                <div
                  className="project-details"
                  id={`details-${p.id}`}
                  hidden={!active}
                >
                  <div>
                    <p>{p.description}</p>
                    {standalone && (
                      <ul>
                        {p.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                    <p className="stack">
                      {p.status} · {p.techStack.join(" · ")}
                    </p>
                    <div className="inline-links">
                      {p.liveUrl && (
                        <a href={p.liveUrl}>
                          {p.id === "nepse-floorsheet"
                            ? "Browse data"
                            : "Open project"}{" "}
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                      {p.githubUrl && (
                        <a href={p.githubUrl}>
                          Source code <ArrowUpRight size={16} />
                        </a>
                      )}
                      {p.privateSource && (
                        <span>
                          <LockKeyhole size={15} /> Private project
                        </span>
                      )}
                      {standalone ? (
                        <button onClick={() => copyLink(p.id)}>
                          <Link2 size={16} />
                          Copy link
                        </button>
                      ) : (
                        <Link href={`/projects/#${p.id}`}>
                          Project details <ArrowRight size={16} />
                        </Link>
                      )}
                    </div>
                    {active && standalone && (
                      <p role="status" className="copy-status">
                        {copyMessage}
                      </p>
                    )}
                  </div>
                  {active && preview && (
                    <Image
                      className="preview"
                      src={preview.image}
                      alt={preview.alt}
                      sizes="(max-width: 760px) 90vw, 320px"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="inline-links more-projects">
          {standalone ? (
            <a href="https://url.jagdishsah.com.np/">
              Live project directory <ArrowUpRight size={16} />
            </a>
          ) : (
            <Link href="/projects/">
              Full project catalogue <ArrowRight size={16} />
            </Link>
          )}
          <Link href="/universe/">
            Explore the planetarium <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
