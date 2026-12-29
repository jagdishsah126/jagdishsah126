import type { Metadata } from "next";
import CvTab from "../../components/tabs/CvTab";
import JsonLd from "../../components/seo/JsonLd";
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
    siteName: "Postcards from Nepal",
    type: "profile",
    images: [ogImage("cv", "Curriculum Vitae — Jagdish Sah, Computer Engineering at IOE WRC")],
  },
};

export default function CvPage() {
  return (
    <div className="sheet inside">
      <JsonLd
        data={profilePage(
          "CV of Jagdish Sah",
          "/cv/",
          "Curriculum Vitae of Jagdish Sah, Computer Engineering student at TU IOE WRC Pokhara.",
        )}
      />
      <JsonLd
        data={breadcrumb([
          { name: "Home", path: "/" },
          { name: "Official CV", path: "/cv/" },
        ])}
      />

      <CvTab />
    </div>
  );
}
