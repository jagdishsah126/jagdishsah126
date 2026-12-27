import React from "react";
import type { Metadata } from "next";
import ContactTab from "../../components/tabs/ContactTab";
import JsonLd from "../../components/seo/JsonLd";
import PageTopBar from "../../components/navigation/PageTopBar";
import { breadcrumb, ogImage } from "../../utils/schema";

export const metadata: Metadata = {
  title: "Contact Jagdish Sah — Email, GitHub & Direct",
  description:
    "Reach Jagdish Sah for engineering opportunities, NEPSE data collaborations or agentic AI projects. Email, GitHub and direct contact.",
  alternates: { canonical: "https://jagdishsah.com.np/contact/" },
  openGraph: {
    title: "Contact Jagdish Sah",
    description:
      "Open for engineering opportunities, NEPSE data collaborations and agentic AI projects.",
    url: "https://jagdishsah.com.np/contact/",
    images: [ogImage("contact", "Contact Jagdish Sah")],
  },
};

export default function ContactPage() {
  return (
    <div className="w-full flex flex-col items-center pt-4">
      <JsonLd data={breadcrumb([{ name: "Hub", path: "/" }, { name: "Contact", path: "/contact/" }])} />

      <PageTopBar path="jagdishsah.com.np/contact" accentClass="text-cyan-400" />

      <ContactTab />
    </div>
  );
}
