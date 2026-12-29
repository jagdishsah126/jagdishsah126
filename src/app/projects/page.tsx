import type { Metadata } from "next";
import ProjectIndex from "../../components/postcards/ProjectIndex";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage, projectItemList } from "../../utils/schema";
import { ALL_PROJECT_BODIES } from "../../data/portfolioData";

export const metadata: Metadata = {
  title: "Projects — Jagdish Sah",
  description: `Explore ${ALL_PROJECT_BODIES.length} projects by Jagdish Sah, from NEPSE data pipelines and offline web apps to Linux tools and interactive poems.`,
  alternates: { canonical: "https://jagdishsah.com.np/projects/" },
  openGraph: {
    title: "Projects — Jagdish Sah",
    description: "NEPSE tools, offline web apps, Linux utilities and creative projects.",
    url: "https://jagdishsah.com.np/projects/",
    images: [ogImage("projects", "Jagdish Sah’s projects")],
  },
};

export default function ProjectsPage() {
  return (
    <div className="sheet">
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects/" },
        ])}
      />
      <JsonLd data={projectItemList(ALL_PROJECT_BODIES)} />
      <ProjectIndex standalone />
    </div>
  );
}
