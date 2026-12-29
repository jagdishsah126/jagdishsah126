import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolioData";
import Navigation from "./Navigation";

export function Frame({ children }: { children: React.ReactNode }) {
  return (
    <div className="post" id="top">
      <div className="paper">
        <a className="skip" href="#main-content">
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content">{children}</main>
        <footer className="colophon">
          <small>Jagdish Sah · Pokhara, Nepal</small>
          <div className="actions">
            <Link href="/">Home</Link>
            <a href={PORTFOLIO_DATA.personal.githubMain}>
              GitHub <ArrowUpRight size={15} />
            </a>
            <a href="#top">
              Top <ArrowUp size={15} />
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}

export function Cover({
  kicker,
  title,
  accent,
  children,
}: {
  kicker: string;
  title: string;
  accent: string;
  children: React.ReactNode;
}) {
  return (
    <header className="cover">
      <div className="intro">
        <div>
          <small>{kicker}</small>
          <h1>
            {title} <em>{accent}</em>
          </h1>
        </div>
        <p>{children}</p>
      </div>
    </header>
  );
}
export function Social() {
  return (
    <div className="actions">
      <a href="https://www.linkedin.com/in/jagdishsah/">
        LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <a href="https://www.instagram.com/jagdish___sah/">
        Instagram <ArrowUpRight size={15} aria-hidden="true" />
      </a>
      <a href="https://www.facebook.com/jagdish.sah.king/">
        Facebook <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </div>
  );
}
