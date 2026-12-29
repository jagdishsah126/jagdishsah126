import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found — Jagdish Sah",
  description: "That page does not exist. Return to the Jagdish Sah portfolio.",
  // Next emits its own `noindex` for the not-found route, but the root layout's
  // `index, follow` is inherited here too, so the page would ship two
  // contradictory tags. Restating it makes both agree.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="lost">
      <small>404 / Off course</small>
      <h1>
        Lost in <em>transit.</em>
      </h1>
      <div className="plate fields" aria-hidden="true" />
      <p>The page you requested could not be found.</p>
      <div className="actions">
        <Link className="letter" href="/">
          Back to Pokhara →
        </Link>
        <Link href="/projects/">Browse projects</Link>
      </div>
    </div>
  );
}
