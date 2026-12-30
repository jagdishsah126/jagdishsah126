"use client";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { matches } from "../workbench/search";
import { Search } from "lucide-react";
import Image from "next/image";
import moon from "../../../profile/moon.jpg";
import canteen from "../../../profile/canteen.gif";
import chart from "../../../profile/broker-flow.jpg";
import { ALL_PROJECT_BODIES as projects } from "@/data/portfolioData";
import {
  isProjectMoon,
  isProjectPlanet,
  isProjectComet,
  ProjectBody,
} from "@/types";

const walkthroughs: Record<string, string> = {
  "the-moon":
    "Enter the poem and tap the wall in the first movement. As you move through the six scenes, try dragging the moon to change how much light reaches the page.",
  "canteen-pwa":
    "In the demo, lunch and dinner cost Rs. 144 together. Add one portion of masu (Rs. 75) and an omelette (Rs. 30). Open Monthly Bill to see the new total of Rs. 249.",
  "floorsheet-visual":
    "Pick a stock and compare the five-day and sixty-day views. Switch from cumulative to daily net quantity to see whether one large day explains a longer trend. Each broker can represent many clients.",
};
const previews: Record<string, typeof moon> = {
  "the-moon": moon,
  "canteen-pwa": canteen,
  "floorsheet-visual": chart,
};
const filters: Record<string, (p: ProjectBody) => boolean> = {
  All: () => true,
  Featured: (p) => !!p.isFlagship,
  Markets: (p) => p.category === "data",
  Web: (p) => p.category === "web",
  Utilities: (p) => ["system", "extension"].includes(p.category),
  Creative: (p) => p.category === "creative",
  Coursework: (p) => p.category === "academic",
  Planets: isProjectPlanet,
  Moons: isProjectMoon,
  Comets: isProjectComet,
};
function relation(p: ProjectBody) {
  if (isProjectMoon(p))
    return (
      "Moon of " +
      projects.find((parent) => parent.id === p.parentPlanetId)?.name
    );
  return isProjectPlanet(p)
    ? "Planet " + p.solarIndex
    : "Comet · " + p.cometName;
}
export default function ProjectsView() {
  const [filter, setFilter] = useState("All");
  const [query, search] = useState("");
  useEffect(() => {
    function reveal(event?: Event) {
      const id =
        event instanceof CustomEvent ? event.detail : location.hash.slice(1);
      if (!projects.some((p) => p.id === id)) return;
      search("");
      setFilter("All");
      requestAnimationFrame(() => {
        const panel = document.getElementById(id);
        if (panel instanceof HTMLDetailsElement) {
          panel.open = true;
          panel.querySelector("summary")?.focus({ preventScroll: true });
          panel.scrollIntoView({ block: "start" });
        }
      });
    }
    reveal();
    window.addEventListener("hashchange", reveal);
    window.addEventListener("select-project", reveal);
    return () => {
      window.removeEventListener("hashchange", reveal);
      window.removeEventListener("select-project", reveal);
    };
  }, []);
  const visible = projects.filter(
    (p) =>
      filters[filter](p) &&
      matches(query, [
        p.name,
        p.tagline,
        p.codename,
        p.description,
        ...p.techStack,
        relation(p),
      ]),
  );
  return (
    <section className="catalog">
      <div className="line">
        <label className="search">
          <Search size={19} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects or tools"
            value={query}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <small role="status">
          {visible.length} of {projects.length} projects
        </small>
      </div>
      <div className="filters" role="group" aria-label="Filter by collection">
        {Object.keys(filters).map((key) => (
          <button
            key={key}
            aria-pressed={key === filter}
            onClick={() => setFilter(key)}
          >
            {key}
          </button>
        ))}
      </div>
      {!visible.length && (
        <div className="paperNote">
          <p>No projects match this search.</p>
          <button
            onClick={() => {
              search("");
              setFilter("All");
            }}
          >
            Clear search and filters →
          </button>
        </div>
      )}
      {visible.map((p) => (
        <details id={p.id} className="record" key={p.id}>
          <summary>
            <small>{String(projects.indexOf(p) + 1).padStart(2, "0")}</small>
            <span>
              <span className="recordName">{p.name.replace(/[_-]/g, " ")}</span>
              {p.tagline}
            </span>
            <small>{p.status}</small>
          </summary>
          <div className="recordBody">
            <small>
              {relation(p)} / {p.codename}
            </small>
            <p>{p.description}</p>
            {walkthroughs[p.id] && (
              <div className="walk">
                <small>Try it yourself</small>
                <p>{walkthroughs[p.id]}</p>
              </div>
            )}
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p>{p.techStack.join(" · ")}</p>
            {previews[p.id] && (
              <Image
                className="sample"
                src={previews[p.id]}
                alt={p.name + " demonstration"}
                unoptimized
              />
            )}
            <div className="actions">
              {p.liveUrl && (
                <a className="letter" href={p.liveUrl}>
                  Open project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {["nepse-data", "my-nepse-diary"].includes(p.id) ? (
                <small>Private repository</small>
              ) : (
                p.githubUrl && (
                  <a href={p.githubUrl}>
                    Source code <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                )
              )}
            </div>
          </div>
        </details>
      ))}
      <a className="catalogLink" href="https://url.jagdishsah.com.np/">
        All live links across my accounts{" "}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
