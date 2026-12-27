import React from "react";
import type { Metadata } from "next";
import CvTab from "../../components/tabs/CvTab";
import JsonLd from "../../components/seo/JsonLd";
import PageTopBar from "../../components/navigation/PageTopBar";
import { breadcrumb, ogImage, profilePage } from "../../utils/schema";

export const metadata: Metadata = {
  title: "CV — Jagdish Sah | Computer Engineering & NEPSE",
  description:
    "Curriculum Vitae of Jagdish Sah: Computer Engineering undergraduate at TU IOE WRC Pokhara, NEPSE data analyst, and builder of autonomous pipelines.",
  alternates: {
    canonical: "https://jagdishsah.com.np/cv/",
  },
  openGraph: {
    title: "CV — Jagdish Sah | Computer Engineering & NEPSE",
    description:
      "Computer Engineering undergraduate at TU IOE WRC Pokhara, NEPSE data analyst, and builder of autonomous pipelines.",
    url: "https://jagdishsah.com.np/cv/",
    siteName: "Jagdish Universe",
    type: "profile",
    images: [ogImage("cv", "Curriculum Vitae — Jagdish Sah, Computer Engineering at IOE WRC")],
  },
};

export default function CvPage() {
  return (
    <div className="cv-page w-full flex flex-col items-center pt-4">
      <JsonLd
        data={profilePage(
          "CV of Jagdish Sah",
          "/cv/",
          "Curriculum Vitae of Jagdish Sah, Computer Engineering student at TU IOE WRC Pokhara."
        )}
      />
      <JsonLd data={breadcrumb([{ name: "Hub", path: "/" }, { name: "Official CV", path: "/cv/" }])} />

      <PageTopBar
        noPrint
        path="jagdishsah.com.np/cv"
        accentClass="text-cyan-400"
      />

      <CvTab />
    </div>
  );
}
