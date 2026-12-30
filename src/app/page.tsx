import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
      <div className="sheet">
        <ProjectIndex />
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
