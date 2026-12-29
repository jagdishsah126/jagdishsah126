import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../../components/seo/JsonLd";
import InlineText from "../../../../components/topics/InlineText";
import { article, breadcrumb, ogImage } from "../../../../utils/schema";
import { TOPICS, getPost, getTopic } from "../../../../data/topics";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.flatMap((topic) =>
    topic.posts.map((post) => ({ slug: topic.slug, post: post.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; post: string }>;
}): Promise<Metadata> {
  const { slug, post: postSlug } = await params;
  const topic = getTopic(slug);
  const post = getPost(slug, postSlug);
  if (!topic || !post) return {};

  const url = `https://jagdishsah.com.np/topics/${topic.slug}/${post.slug}/`;
  return {
    title: `${post.title} — Jagdish Sah`,
    description: post.summary,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.summary,
      url,
      type: "article",
      publishedTime: post.date,
      images: [ogImage(topic.slug, `${post.title} — ${topic.title}`)],
    },
  };
}

export default async function TopicPostPage({
  params,
}: {
  params: Promise<{ slug: string; post: string }>;
}) {
  const { slug, post: postSlug } = await params;
  const topic = getTopic(slug);
  const post = getPost(slug, postSlug);
  if (!topic || !post) notFound();

  const path = `/topics/${topic.slug}/${post.slug}/`;

  const words = post.body.join(" ").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));

  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Topics", path: "/topics/" },
          { name: topic.title, path: `/topics/${topic.slug}/` },
          { name: post.title, path },
        ])}
      />
      <JsonLd
        data={article({
          title: post.title,
          description: post.summary,
          path,
          datePublished: post.date,
        })}
      />

      <article className="reading">
        <Link className="backLink" href={"/topics/" + topic.slug + "/"}>
          ← {topic.title}
        </Link>
        <small>
          Jagdish Sah / <time dateTime={post.date}>{post.date}</time> /{" "}
          {minutes} min read
        </small>
        <h1>{post.title}</h1>
        <p className="standfirst">{post.summary}</p>
        <div className="plate night" aria-hidden="true" />
        <div className="prose">
          {post.body.map((text, i) => (
            <p key={i}>
              <InlineText text={text} />
            </p>
          ))}
        </div>
        <Link className="inkLink" href="/topics/">
          More field notes →
        </Link>
      </article>
    </>
  );
}
