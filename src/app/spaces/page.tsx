import React from "react";
import type { Metadata } from "next";
import DigitalSpacesTab from "../../components/tabs/DigitalSpacesTab";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage } from "../../utils/schema";

export const metadata: Metadata = {
  title: "Digital Spaces — Jagdish Sah | GitHub Presence Map",
  description:
    "The four GitHub spaces of Jagdish Sah, separated by purpose: main profile, data pipelines, personal workshop and AI agents.",
  alternates: { canonical: "https://jagdishsah.com.np/spaces/" },
  openGraph: {
    title: "Digital Spaces — Jagdish Sah",
    description:
      "Four purposeful GitHub spaces: profile, data pipelines, personal workshop and AI agents.",
    url: "https://jagdishsah.com.np/spaces/",
    images: [
      ogImage("spaces", "Digital Spaces — four GitHub spaces of Jagdish Sah"),
    ],
  },
};

export default function SpacesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "Digital Spaces", path: "/spaces/" },
        ])}
      />

      <DigitalSpacesTab />
    </>
  );
}
