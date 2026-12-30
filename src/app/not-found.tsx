import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found — Jagdish Sah",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="sheet inside">
      <div className="page-intro">
        <p className="kicker">404 · Off the trail</p>
        <h1 className="display">
          A hidden <em>path</em>
        </h1>
        <p>
          I couldn’t find that page. Try the project index or take a detour through the planetarium.
        </p>
        <div className="inline-links">
          <Link className="pill" href="/">
            Back home
          </Link>
          <Link href="/projects/">
            Projects <ArrowRight size={16} />
          </Link>
          <Link href="/universe/">
            Planetarium <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
