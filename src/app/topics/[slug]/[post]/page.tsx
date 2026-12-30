import Scene, { covers } from "../../../../components/Scene";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../../components/seo/JsonLd";
import InlineText from "../../../../components/topics/InlineText";
import { article, breadcrumb, ogImage } from "../../../../utils/schema";
import { displayDate, TOPICS, getPost, getTopic } from "../../../../data/topics";
import { ArrowLeft, ArrowRight } from "lucide-react";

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
    <div className="sheet inside reading">
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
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

      <Link className="text-link" href={`/topics/${topic.slug}/`}>
        <ArrowLeft size={16} /> {topic.title}
      </Link>
      <article>
        <div className="chapter"><Scene tile={covers[topic.slug]} /></div>
        <h1 className="display">{post.title}</h1>
        <p className="kicker">
          <time dateTime={post.date}>{displayDate(post.date)}</time> · {minutes} min read
        </p>
        <p className="standfirst">{post.summary}</p>
        <div className="prose ruled">
          {post.body.map((paragraph, i) => (
            <p key={i}>
              <InlineText text={paragraph} />
            </p>
          ))}
        </div>
        {post.resources && (
          <section className="ruled">
            <h2 className="kicker">Tools in this note</h2>
            <div className="reading-list">
              {post.resources.map((item) => (
                <a href={item.href} key={item.href}>
                  {item.label} <ArrowRight size={16} />
                </a>
              ))}
            </div>
          </section>
        )}
        <Link className="text-link" href="/topics/">
          More writing <ArrowRight size={16} />
        </Link>
      </article>
    </div>
  );
}
