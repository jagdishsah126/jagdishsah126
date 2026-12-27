import React from "react";
import type { Metadata } from "next";
import ProjectsView from "../../components/views/ProjectsView";
import JsonLd from "../../components/seo/JsonLd";
import PageTopBar from "../../components/navigation/PageTopBar";
import { breadcrumb, ogImage, projectItemList } from "../../utils/schema";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../../data/portfolioData";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: `Projects — Jagdish Sah | ${PORTFOLIO_DATA.planets.length} Planets, ${PORTFOLIO_DATA.moons.length} Moons & Halley's Comet`,
  description: `${ALL_PROJECT_BODIES.length} celestial projects by Jagdish Sah: autonomous NEPSE data pipelines, offline PWA tools, Linux utilities, lunar poetry, and a 3D warp-drive universe.`,
  alternates: { canonical: "https://jagdishsah.com.np/projects/" },
  openGraph: {
    title: "Projects — Jagdish Sah",
    description:
      "Autonomous NEPSE data pipelines, offline PWA tools, Linux utilities and agentic AI systems.",
    url: "https://jagdishsah.com.np/projects/",
    images: [ogImage("projects", "Projects — autonomous pipelines, PWA tools and agentic AI")],
  },
};

export default function ProjectsPage() {
  return (
    <div className="w-full flex flex-col items-center pt-4">
      <JsonLd data={breadcrumb([{ name: "Hub", path: "/" }, { name: "Projects", path: "/projects/" }])} />
      <JsonLd data={projectItemList(ALL_PROJECT_BODIES)} />

      <PageTopBar path="jagdishsah.com.np/projects" accentClass="text-cyan-400" />

      <div className="w-full max-w-4xl px-4 mb-4">
        <a
          href="https://url.jagdishsah.com.np/"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-space-card/70 backdrop-blur-md border border-white/10 px-5 py-3 transition-colors hover:bg-space-card-hover"
        >
          <span className="text-xs text-slate-300">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-400 block mb-0.5">
              Full index
            </span>
            22 live projects across four accounts, one page
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 shrink-0">
            <span className="hidden sm:inline">url.jagdishsah.com.np</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </a>
      </div>

      <ProjectsView />
    </div>
  );
}
