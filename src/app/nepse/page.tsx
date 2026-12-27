import React from "react";
import type { Metadata } from "next";
import NepseTab from "../../components/tabs/NepseTab";
import JsonLd from "../../components/seo/JsonLd";
import PageTopBar from "../../components/navigation/PageTopBar";
import { breadcrumb, ogImage } from "../../utils/schema";

export const metadata: Metadata = {
  title: "NEPSE Analysis — Jagdish Sah | Research & Tooling",
  description:
    "NEPSE market analysis by Jagdish Sah: floorsheet data pipelines, a swing trading framework and quantitative tooling for Nepal's stock exchange.",
  alternates: { canonical: "https://jagdishsah.com.np/nepse/" },
  openGraph: {
    title: "NEPSE Analysis — Jagdish Sah",
    description:
      "Floorsheet data pipelines, swing trading framework and quantitative tooling for Nepal's stock exchange.",
    url: "https://jagdishsah.com.np/nepse/",
    images: [ogImage("nepse", "NEPSE Analysis — floorsheet pipelines and broker tracking")],
  },
};

export default function NepsePage() {
  return (
    <div className="w-full flex flex-col items-center pt-4">
      <JsonLd data={breadcrumb([{ name: "Hub", path: "/" }, { name: "NEPSE Analysis", path: "/nepse/" }])} />

      <PageTopBar path="jagdishsah.com.np/nepse" accentClass="text-emerald-400" />

      <NepseTab />
    </div>
  );
}
