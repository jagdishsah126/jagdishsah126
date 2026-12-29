import { Cover } from "@/components/nocturne/Frame";
import React from "react";
import type { Metadata } from "next";
import ProjectsView from "../../components/views/ProjectsView";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage, projectItemList } from "../../utils/schema";
import { ALL_PROJECT_BODIES } from "../../data/portfolioData";

export const metadata: Metadata = {
  title: `Projects — Jagdish Sah | ${ALL_PROJECT_BODIES.length} projects from Nepal`,
  description: `${ALL_PROJECT_BODIES.length} celestial projects by Jagdish Sah: autonomous NEPSE data pipelines, offline PWA tools, Linux utilities, lunar poetry, and a 3D warp-drive universe.`,
  alternates: { canonical: "https://jagdishsah.com.np/projects/" },
  openGraph: {
    title: "Projects — Jagdish Sah",
    description:
      "Autonomous NEPSE data pipelines, offline PWA tools, Linux utilities and agentic AI systems.",
    url: "https://jagdishsah.com.np/projects/",
    images: [
      ogImage(
        "projects",
        "Projects — autonomous pipelines, PWA tools and agentic AI",
      ),
    ],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Projects", path: "/projects/" },
        ])}
      />
      <JsonLd data={projectItemList(ALL_PROJECT_BODIES)} />

      <Cover
        kicker="02 / Project catalogue"
        title="On my"
        accent="desk."
      >
        Search my projects by name or technology. Open an entry for the build
        notes, stack and links to the work.
      </Cover>
      <ProjectsView />
    </>
  );
}
