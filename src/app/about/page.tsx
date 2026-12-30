import React from "react";
import type { Metadata } from "next";
import JourneyTab from "../../components/tabs/JourneyTab";
import JsonLd from "../../components/seo/JsonLd";
import { breadcrumb, ogImage, profilePage } from "../../utils/schema";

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
    siteName: "Workbench · Jagdish Sah",
    type: "profile",
    images: [
      ogImage("about", "About Jagdish Sah — from Siraha to IOE WRC Pokhara"),
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={profilePage(
          "About Jagdish Sah",
          "/about/",
          "Journey of Jagdish Sah from Bishnupur, Siraha to IOE WRC Pokhara.",
        )}
      />
      <JsonLd
        data={breadcrumb([
          { name: "Hub", path: "/" },
          { name: "About", path: "/about/" },
        ])}
      />

      <JourneyTab />
    </>
  );
}
