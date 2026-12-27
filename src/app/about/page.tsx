import React from "react";
import type { Metadata } from "next";
import JourneyTab from "../../components/tabs/JourneyTab";
import JsonLd from "../../components/seo/JsonLd";
import PageTopBar from "../../components/navigation/PageTopBar";
import { breadcrumb, ogImage, profilePage } from "../../utils/schema";
import Link from "next/link";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "About Jagdish Sah — IOE WRC Student from Siraha",
  description:
    "Journey of Jagdish Sah: roots in Bishnupur, Siraha, +2 Science at Prasadi Academy, and Computer Engineering at IOE WRC Pokhara, Nepal.",
  alternates: {
    canonical: "https://jagdishsah.com.np/about/",
  },
  openGraph: {
    title: "About Jagdish Sah — IOE WRC Student from Siraha",
    description:
      "Roots in Bishnupur, Siraha, +2 Science at Prasadi Academy, and Computer Engineering at IOE WRC Pokhara.",
    url: "https://jagdishsah.com.np/about/",
    siteName: "Jagdish Universe",
    type: "profile",
    images: [ogImage("about", "About Jagdish Sah — from Siraha to IOE WRC Pokhara")],
  },
};

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col items-center pt-4">
      <JsonLd
        data={profilePage(
          "About Jagdish Sah",
          "/about/",
          "Journey of Jagdish Sah from Bishnupur, Siraha to IOE WRC Pokhara."
        )}
      />
      <JsonLd data={breadcrumb([{ name: "Hub", path: "/" }, { name: "About", path: "/about/" }])} />

      <PageTopBar path="jagdishsah.com.np/about" accentClass="text-violet-400">
        <Link
          href="/cv/"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/30 text-xs font-mono text-cyan-300 transition-all"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Official CV</span>
        </Link>
      </PageTopBar>

      {/* Main Journey Content */}
      <JourneyTab />
    </div>
  );
}
