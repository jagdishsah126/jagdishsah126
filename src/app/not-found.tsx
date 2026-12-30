import React from "react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found — Jagdish Sah",
  description: "That page does not exist. Return to the Jagdish Sah portfolio.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="lost">
      <small>404 / Page not found</small>
      <h1>
        Missing <em>part.</em>
      </h1>
      <div className="plate" aria-hidden="true" />
      <p>The page you requested could not be found.</p>
      <div className="actions">
        <Link className="letter" href="/">
          Back to the bench →
        </Link>
        <Link href="/projects/">Browse projects</Link>
      </div>
    </div>
  );
}
