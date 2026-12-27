import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import PageTopBar from "../../../components/navigation/PageTopBar";
import { breadcrumb, ogImage } from "../../../utils/schema";
import { TOPICS, getTopic } from "../../../data/topics";
import { ArrowRight, ExternalLink } from "lucide-react";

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

const ACCENT_TEXT: Record<string, string> = {
  cyan: "text-cyan-300",
  violet: "text-violet-300",
  emerald: "text-emerald-300",
  amber: "text-amber-300",
  rose: "text-rose-300",
};

export default async function TopicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const accent = ACCENT_TEXT[topic.accent];

  return (
    <div className="w-full flex flex-col items-center pt-4">
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Topics", path: "/topics/" },
          { name: topic.title, path: `/topics/${topic.slug}/` },
        ])}
      />

      <PageTopBar
        backHref="/topics/"
        backLabel="All topics"
        path={`jagdishsah.com.np/topics/${topic.slug}`}
        accentClass="text-cyan-400"
        maxWidthClass="max-w-3xl"
      />

      <article className="w-full max-w-3xl px-4">
        <h1 className={`text-3xl sm:text-4xl font-extrabold mb-2 tracking-tight ${accent}`}>
          {topic.title}
        </h1>
        <p className="text-sm text-slate-400 font-mono mb-6">{topic.tagline}</p>

        <div className="rounded-3xl border border-white/10 bg-space-card/50 backdrop-blur-md p-5 sm:p-7 mb-8">
          <div className="space-y-4 text-sm md:text-[15px] text-slate-200 leading-relaxed">
            {topic.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <section className="rounded-2xl bg-space-card/70 backdrop-blur-md border border-white/10 p-5">
          <h2 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-3">
            Start here
          </h2>
          <ul className="space-y-2.5">
            {topic.links.map((link) =>
              link.external ? (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-start gap-1.5 text-xs text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ) : (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-start gap-1.5 text-xs text-slate-300 hover:text-cyan-300 transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              )
            )}
          </ul>
        </section>

        {topic.posts.length > 0 && (
          <section className="mt-8">
            <h2 className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-3">
              Posts
            </h2>
            <ul className="space-y-3">
              {topic.posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/topics/${topic.slug}/${post.slug}/`}
                    className="block rounded-2xl bg-space-card/70 backdrop-blur-md border border-white/10 p-5 transition-all hover:-translate-y-0.5 hover:bg-space-card-hover hover:border-cyan-400/30"
                  >
                    <h3 className="text-base font-bold text-white mb-1">{post.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{post.summary}</p>
                    <time
                      dateTime={post.date}
                      className="mt-2 block text-[11px] font-mono text-slate-400"
                    >
                      {post.date}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
