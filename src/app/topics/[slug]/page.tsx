import { ArrowUpRight } from "lucide-react";
import { Cover } from "@/components/workbench/Frame";
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import { breadcrumb, ogImage } from "../../../utils/schema";
import { TOPICS, getTopic } from "../../../data/topics";

/** Every topic page is prerendered; an unknown slug is a 404, not a runtime render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};

  const url = `https://jagdishsah.com.np/topics/${topic.slug}/`;
  return {
    title: `${topic.title} — Jagdish Sah`,
    description: topic.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${topic.title} — Jagdish Sah`,
      description: topic.description,
      url,
      images: [ogImage(topic.slug, `${topic.title} — ${topic.tagline}`)],
    },
  };
}

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Topics", path: "/topics/" },
          { name: topic.title, path: `/topics/${topic.slug}/` },
        ])}
      />

      <Link className="backLink" href="/topics/">
        ← All writing
      </Link>
      <Cover
        kicker={"Notebook / " + topic.tagline}
        title={topic.title.split(" ").slice(0, -1).join(" ")}
        accent={topic.title.split(" ").slice(-1)[0]}
      >
        {topic.description}
      </Cover>
      <div className="split topic">
        <aside>
          <small>Related pages</small>
          {topic.links.map((l) =>
            l.external ? (
              <a key={l.href} href={l.href}>
                {l.label} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <Link key={l.href} href={l.href}>
                {l.label} →
              </Link>
            ),
          )}
        </aside>
        <div className="prose">
          {topic.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          {topic.posts.map((post) => (
            <Link
              className="articleCard"
              key={post.slug}
              href={"/topics/" + slug + "/" + post.slug + "/"}
            >
              <small>Article / {post.date}</small>
              <h2>{post.title} →</h2>
              <p>{post.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
