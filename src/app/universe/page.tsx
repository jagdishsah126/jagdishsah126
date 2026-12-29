import type { Metadata, Viewport } from "next";
import HomeView from "../../components/views/HomeView";
import GlassDock from "../../components/navigation/GlassDock";
import Starfield from "../../components/cosmic/Starfield";
import AuroraGlow from "../../components/cosmic/AuroraGlow";

export const metadata: Metadata = {
  title: "Project planetarium — Jagdish Sah",
  description: "Explore Jagdish Sah’s projects as an interactive solar system.",
  alternates: { canonical: "https://jagdishsah.com.np/universe/" },
  openGraph: {
    title: "Project planetarium — Jagdish Sah",
    description: "Explore the interactive solar system.",
    url: "https://jagdishsah.com.np/universe/",
    images: ["/og/home.jpg"],
  },
};

export const viewport: Viewport = { colorScheme: "dark", themeColor: "#03050c" };

export default function Planetarium() {
  return (
    <div className="universe bg-space-void text-slate-100 relative isolate pb-28">
      <Starfield />
      <AuroraGlow />
      <div className="relative z-10">
        <HomeView />
        <GlassDock />
      </div>
    </div>
  );
}
