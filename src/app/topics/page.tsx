import Scene, { covers } from "../../components/Scene";
import ForestFrame from "../../components/ForestFrame";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage, topicItemList } from "../../utils/schema";
import { TOPICS } from "../../data/topics";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Topics — Jagdish Sah | NEPSE, Code and Life",
  description:
    "Five sections by Jagdish Sah: NEPSE tools, my market view, my trading strategy, life in Nepal, and a computer engineering career.",
  alternates: { canonical: "https://jagdishsah.com.np/topics/" },
  openGraph: {
    title: "Topics — Jagdish Sah",
    description:
      "NEPSE tools, market views, trading strategy, life and career — written from Nepal.",
    url: "https://jagdishsah.com.np/topics/",
    images: [ogImage("topics", "Topics — NEPSE, code, life and career")],
  },
};

export default function TopicsPage() {
  return (
    <div className="sheet inside">
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Writing", path: "/topics/" },
        ])}
      />
      <JsonLd data={topicItemList(TOPICS)} />
      <ForestFrame>
        <header className="page-intro panorama notebook">
          <p className="kicker">Writing from Pokhara</p>
          <h1 className="display">
            Field <em>notes</em>
          </h1>
          <p>
            Notes on building software, reading Nepal’s stock market, and growing up between Siraha
            and Pokhara.
          </p>
        </header>
      </ForestFrame>
      <div className="shelf">
        {TOPICS.map((topic) => (
          <ForestFrame key={topic.slug}>
            <article className="book">
              <Link className="topic-link" href={`/topics/${topic.slug}/`}>
                <Scene tile={covers[topic.slug]} />
                <h2 className="display">
                  {topic.title} <ArrowRight />
                </h2>
              </Link>
              <div>
                <p>{topic.tagline}</p>
                {topic.posts.map((post) => (
                  <Link
                    key={post.slug}
                    className="text-link"
                    href={`/topics/${topic.slug}/${post.slug}/`}
                  >
                    {post.title} <ArrowRight size={16} />
                  </Link>
                ))}
              </div>
            </article>
          </ForestFrame>
        ))}
      </div>
    </div>
  );
}
