import { Cover } from "@/components/workbench/Frame";
import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage, topicItemList } from "../../utils/schema";
import { TOPICS } from "../../data/topics";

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
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Topics", path: "/topics/" },
        ])}
      />
      <JsonLd data={topicItemList(TOPICS)} />

      <Cover kicker="04 / Writing" title="Open" accent="notebook.">
        A notebook from Pokhara. Choose a subject to read my introduction,
        follow related projects and find published articles.
      </Cover>
      <section className="topicIndex">
        {TOPICS.map((topic, i) => (
          <Link
            className="topicRow"
            href={"/topics/" + topic.slug + "/"}
            key={topic.slug}
          >
            <small>0{i + 1}</small>
            <div>
              <h2>{topic.title}</h2>
              <p>{topic.tagline}</p>
            </div>
            <small>
              {topic.posts.length
                ? topic.posts.length +
                  (topic.posts.length === 1 ? " article" : " articles")
                : "Introduction"}
            </small>
            <span>→</span>
          </Link>
        ))}
      </section>
    </>
  );
}
