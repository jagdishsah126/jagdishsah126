import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import portrait from "../../public/jagdish.webp";
import Postcard from "./Postcard";
import ProjectIndex from "../components/postcards/ProjectIndex";
import JsonLd from "../components/seo/JsonLd";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { displayDate, TOPICS } from "../data/topics";
import { breadcrumb } from "../utils/schema";

export const metadata: Metadata = {
  title: "Jagdish Sah — Postcards from Nepal",
  description:
    "Computer engineering in Pokhara, projects for Nepal’s stock market and hostel life, and writing by Jagdish Sah.",
  alternates: { canonical: "https://jagdishsah.com.np/" },
};

export default function Home() {
  const latest = TOPICS.flatMap((topic) => topic.posts.map((post) => ({ ...post, topic }))).sort(
    (a, b) => b.date.localeCompare(a.date),
  )[0];

  return (
    <div className="sheet">
      <JsonLd data={breadcrumb([{ name: "Home", path: "/" }])} />
      <div className="intro">
        <div>
          <p className="kicker">
            <MapPin size={16} /> Pokhara, Nepal <span>/</span> <span lang="ne">पोखरा</span>
          </p>
          <h1 className="display">
            {PORTFOLIO_DATA.personal.preferredName} <em>Sah</em>
          </h1>
        </div>
        <Link className="portrait-stamp" href="/about/" title="About Jagdish Sah">
          <span className="stamp-paper">
            <span className="stamp-photo">
              <Image
                src={portrait}
                alt="About Jagdish Sah"
                sizes="(max-width: 520px) 44vw, 264px"
                quality={88}
                priority
              />
            </span>
            <span className="stamp-label">
              <span lang="ne">नेपाल</span>
              <span>Nepal</span>
            </span>
          </span>
        </Link>
        <p>
          I study computer engineering at IOE WRC. I build tools for{" "}
          <Link href="/nepse/">Nepal’s stock market</Link> and{" "}
          <Link href="/projects/#canteen-pwa">my hostel canteen</Link>. I also wrote a{" "}
          <Link href="/projects/#the-moon">poem you can touch</Link>.
        </p>
      </div>
      <Postcard />
      <details style={{marginTop:24}}>
        <summary style={{cursor:"pointer",paddingBlock:12}}>Bishnupur to Pokhara · Follow the journey without flipping</summary>
        <nav className="inline-links" aria-label="Journey shortcuts">
          {PORTFOLIO_DATA.journey.map(step => <Link key={step.anchor} className="text-link" href={"/about/#"+step.anchor}>{step.location.split(",")[0]}</Link>)}
          <Link className="text-link" href="/projects/#canteen-pwa">Pokhara · Hostel canteen app</Link>
        </nav>
      </details>
      <ProjectIndex />
      {latest && (
        <section className="latest split">
          <div>
            <h2 className="display">Writing</h2>
            <Link href="/topics/" className="text-link">
              All topics <ArrowRight size={16} />
            </Link>
          </div>
          <Link className="note-link" href={`/topics/${latest.topic.slug}/${latest.slug}/`}>
            <span className="kicker">
              {latest.topic.title} · <time dateTime={latest.date}>{displayDate(latest.date)}</time>
            </span>
            <h3>
              {latest.title} <ArrowRight />
            </h3>
            <p>{latest.summary}</p>
          </Link>
        </section>
      )}
    </div>
  );
}
