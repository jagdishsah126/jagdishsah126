"use client";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Printer } from "lucide-react";
import {
  PORTFOLIO_DATA as data,
  ALL_PROJECT_BODIES,
} from "@/data/portfolioData";
export default function CvTab() {
  const { personal, education, skills } = data;
  const [plain, setPlain] = useState(false);
  return (
    <>
      <div className="line tools no-print">
        <small>06 / Curriculum vitae</small>
        <div className="actions">
          <button aria-pressed={plain} onClick={() => setPlain(!plain)}>
            {plain ? "Workbench view" : "Plain view"}
          </button>
          <button className="letter" onClick={() => window.print()}>
            <Printer size={17} /> Print / Save PDF
          </button>
        </div>
      </div>
      <article className="resume" data-plain={plain}>
        <header>
          <div>
            <h1>{personal.name}</h1>
            <p>Computer Engineering student & NEPSE market data analyst</p>
            <p>{personal.location}</p>
            <div className="actions">
              <a href={"mailto:" + personal.email}>{personal.email}</a>
              <a href={"tel:" + personal.phone.replace(/\s/g, "")}>
                {personal.phone}
              </a>
              <a href={"https://" + personal.domain}>{personal.domain}</a>
              <a href={personal.githubMain}>
                GitHub <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
          <Image
            src={personal.formalPhoto}
            width={144}
            height={178}
            alt="Jagdish Sah"
            unoptimized
          />
        </header>
        <h2>Education</h2>
        {education.map((e) => (
          <section key={e.degree}>
            <small>{e.period}</small>
            <h3>{e.degree}</h3>
            <p>
              {e.institution} · {e.location}
            </p>
            <p>{e.status || e.score}</p>
            <ul>
              {e.details.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </section>
        ))}
        <h2>Technical skills</h2>
        {skills.map((s) => (
          <section className="skill" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.skills.map((x) => x.name).join(" · ")}</p>
          </section>
        ))}
        <h2>Languages</h2>
        <p>{personal.languages.map((l) => l.name).join(" · ")}</p>
        <h2 className="cvWork">Selected projects</h2>
        {ALL_PROJECT_BODIES.filter((p) => p.isFlagship).map((p) => (
          <section key={p.id}>
            <h3>{p.name.replace(/[_-]/g, " ")}</h3>
            <p className="no-print">{p.description}</p>
            <p className="hidden print:block">{p.tagline}</p>
            <p>{p.techStack.join(" · ")}</p>
            <details className="no-print">
              <summary>Project highlights</summary>
              <ul>
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </details>
            <div className="actions">
              {p.liveUrl && (
                <a href={p.liveUrl}>
                  View project <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {p.githubUrl && (
                <a href={p.githubUrl}>
                  Source code <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
