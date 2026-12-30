import Scene, { covers } from "../../../components/Scene";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import { breadcrumb, ogImage } from "../../../utils/schema";
import { displayDate, TOPICS, getTopic } from "../../../data/topics";
import { ArrowLeft, ArrowRight } from "lucide-react";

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

export default async function TopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  return (
    <div className="sheet inside reading">
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Topics", path: "/topics/" },
          { name: topic.title, path: `/topics/${topic.slug}/` },
        ])}
      />

      <Link href="/topics/" className="text-link">
        <ArrowLeft size={16} /> All topics
      </Link>
      <article>
        <div className="chapter"><Scene tile={covers[topic.slug]} /></div>
        <h1 className="display">{topic.title}</h1>
        <div className="prose">
          {topic.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {topic.posts.length > 0 && (
          <section className="ruled">
            <h2 className="kicker">Articles</h2>
            {topic.posts.map((post) => (
              <Link
                className="note-link"
                key={post.slug}
                href={`/topics/${topic.slug}/${post.slug}/`}
              >
                <h3>
                  {post.title} <ArrowRight size={20} />
                </h3>
                <p>{post.summary}</p>
                <time dateTime={post.date}>{displayDate(post.date)}</time>
              </Link>
            ))}
          </section>
        )}
        <section className="ruled">
          <h2 className="kicker">Related pages</h2>
          <div className="reading-list">
            {topic.links.map((link) =>
              link.external ? (
                <a key={link.href} href={link.href}>
                  {link.label} <ArrowRight size={16} />
                </a>
              ) : (
                <Link key={link.href} href={link.href}>
                  {link.label} <ArrowRight size={16} />
                </Link>
              ),
            )}
          </div>
        </section>
      </article>
    </div>
  );
}
