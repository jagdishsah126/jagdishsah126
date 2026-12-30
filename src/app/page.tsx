import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { previewFor } from "../data/previews";
import { ALL_PROJECT_BODIES } from "../data/portfolioData";
import Grove from "./Grove";
import ProjectIndex from "../components/postcards/ProjectIndex";
import JsonLd from "../components/seo/JsonLd";
import { displayDate, TOPICS } from "../data/topics";
import { breadcrumb } from "../utils/schema";

export const metadata: Metadata = {
  title: "Jagdish Sah — Forest Notes",
  description:
    "Computer engineering in Pokhara, projects for Nepal’s stock market and hostel life, and writing by Jagdish Sah.",
  alternates: { canonical: "https://jagdishsah.com.np/" },
};

export default function Home() {
  const latest = TOPICS.flatMap((topic) => topic.posts.map((post) => ({ ...post, topic }))).sort(
    (a, b) => b.date.localeCompare(a.date),
  )[0];

  return (
    <>
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }])} />
      <Grove />
      <section className="sheet showcase" id="selected" aria-labelledby="featured-title">
        <div className="index-title">
          <h2 className="display" id="featured-title">
            Selected <em>work</em>
          </h2>
          <a className="text-link" href="#work">
            All {ALL_PROJECT_BODIES.length} projects ↓
          </a>
        </div>
        <div className="examples">
          {[
            [
              "floorsheet-visual",
              "Compare brokers over the same dates. Switch from daily trades to cumulative shares to see how a single session changes the trend.",
            ],
            [
              "canteen-pwa",
              "Track meals without a connection and check the monthly bill against the hostel ledger. Records stay on the device.",
            ],
            [
              "the-moon",
              "A poem told in six movements. Enter the first scene and try moving the moon to change the light.",
            ],
          ].map(([id, note]) => {
            const project = ALL_PROJECT_BODIES.find((item) => item.id === id);
            if (!project) return null;
            const shot = previewFor(project);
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
                  <h3>{project.name} →</h3>
                </Link>
                <p>{note}</p>
                {project.liveUrl && (
                  <a className="text-link" href={project.liveUrl}>
                    Open {project.name} ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>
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
