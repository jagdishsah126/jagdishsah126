import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { previewFor } from "../data/previews";
import { ALL_PROJECT_BODIES } from "../data/portfolioData";
import Letters from "./Letters";
import ProjectIndex from "../components/postcards/ProjectIndex";
import JsonLd from "../components/seo/JsonLd";
import { displayDate, TOPICS } from "../data/topics";
import { breadcrumb } from "../utils/schema";

export const metadata: Metadata = {
  title: "Jagdish Sah — Love Letters",
  description:
    "Six letters from Pokhara, an interactive moon poem and the romantic side of Jagdish Sah’s engineering projects.",
  alternates: { canonical: "https://jagdishsah.com.np/" },
};

export default function Home() {
  const latest = TOPICS.flatMap((topic) => topic.posts.map((post) => ({ ...post, topic }))).sort(
    (a, b) => b.date.localeCompare(a.date),
  )[0];

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }])} />
      <Letters />
      <section className="sheet showcase" id="selected" aria-labelledby="featured-title">
        <div className="index-title">
          <h2 className="display" id="featured-title">
            Made with <em>love</em>
          </h2>
          <a className="text-link" href="#work">
            All {ALL_PROJECT_BODIES.length} projects ↓
          </a>
        </div>
        <div className="examples">
          {[
            ["the-moon", "Six movements, from a knock on a wall to a moon you can move. I wrote six little letters in reply. Read them at the top of this page."],
            ["project-zara", "If a memory were a star, what would a year look like? In Zara, memories form constellations and letters can wait for a future day."],
            ["merge-conflict-love", "Asking someone out is the one thing I can’t debug in advance. So I gave the butterflies a terminal, a little confetti and a very serious deployment script."],
          ].map(([id, note]) => {
            const project = ALL_PROJECT_BODIES.find((item) => item.id === id);
            if (!project) return null;
            const shot = previewFor(project);
            const name = id === "the-moon" ? "The Lit Side" : id === "merge-conflict-love" ? "Ask Her" : project.name;
            return (
              <article key={id}>
                <Link href={"/projects/#" + id}>
                  {shot && (
                    <Image
                      src={shot.src}
                      width={shot.width}
                      height={shot.height}
                      alt={shot.alt}
                      unoptimized
                    />
                  )}
                  <h3>{name} →</h3>
                </Link>
                <p>{note}</p>
                {project.liveUrl && (
                  <a className="text-link" href={project.liveUrl}>
                    Open {name} ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <aside className="moonlinks sheet">
        <p className="hand">Still awake?</p>
        <a href="https://moon.jagdishsah.com.np/web/moonwater.html">Visit Moonwater ↗</a>
        <a href="https://moon.jagdishsah.com.np/web/moon.html">Kathmandu moon card ↗</a>
      </aside>
      <ProjectIndex />
      <div className="sheet">
        {latest && (
          <section className="latest split">
            <div>
              <h2 className="display">
                Field <em>notes</em>
              </h2>
              <Link href="/topics/" className="text-link">
                All topics <ArrowRight size={16} />
              </Link>
            </div>
            <Link className="note-link" href={`/topics/${latest.topic.slug}/${latest.slug}/`}>
              <span className="kicker">
                {latest.topic.title} ·{" "}
                <time dateTime={latest.date}>{displayDate(latest.date)}</time>
              </span>
              <h3>
                {latest.title} <ArrowRight />
              </h3>
              <p>{latest.summary}</p>
            </Link>
          </section>
        )}
      </div>
    </>
  );
}
