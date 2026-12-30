import ForestFrame from "../ForestFrame";
import Scene, { scenes } from "../Scene";
import Image from "next/image";
import Link from "next/link";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../../data/portfolioData";
import PrintButton from "../postcards/PrintButton";

export default function CvTab() {
  const { personal, education, skills } = PORTFOLIO_DATA;
  const featured = ALL_PROJECT_BODIES.filter((project) => project.isFlagship);
  return (
    <article className="cv">
      <ForestFrame>
        <div className="panorama lake">
          <div className="cv-actions no-print">
            <p className="kicker">Curriculum vitae</p>
            <PrintButton />
          </div>
          <header className="cv-heading">
            <div>
              <h1 className="display">{personal.name}</h1>
              <p>Computer Engineering Student &amp; NEPSE Market Data Analyst</p>
              <div className="cv-links">
                <span>{personal.location}</span>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
                <a href={`tel:${personal.phone.replace(/\s/g, "")}`}>{personal.phone}</a>
                <a href={`https://${personal.domain}`}>{personal.domain}</a>
                <a href={personal.githubMain}>github.com/jagdishsah126</a>
              </div>
            </div>
            <Image src={personal.formalPhoto} alt="Jagdish Sah" width={120} height={149} priority />
          </header>
        </div>
      </ForestFrame>
      <nav className="cv-nav no-print" aria-label="CV sections">
        <a href="#education">Education</a>
        <a href="#skills">Technical skills</a>
        <a href="#selected">Selected projects</a>
      </nav>
      <p className="cv-summary">
        I study computer engineering at Tribhuvan University’s Western Regional Campus in Pokhara. I
        build data pipelines for the Nepal Stock Exchange, offline web apps for students and desktop
        utilities for Linux.
      </p>
      <section id="education">
        <h2 className="kicker">Education</h2>
        {education.map((edu) => (
          <div className="cv-item" key={edu.degree}>
            <div className="cv-line">
              <h3>{edu.degree}</h3>
              <span>{edu.period}</span>
            </div>
            <p>
              {edu.institution} · {edu.location}
            </p>
            <p>{edu.score ?? edu.status}</p>
            <ul>
              {edu.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section id="skills">
        <h2 className="kicker">Technical skills</h2>
        <dl className="skills">
          {skills.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.skills.map((skill) => skill.name).join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="cv-work" id="selected">
        <h2 className="kicker">Selected projects · Jagdish Sah</h2>
        {featured.map((p) => (
          <div key={p.id} className="cv-item">
            <Link
              className="cv-art no-print"
              href={`/projects/#${p.id}`}
              aria-label={`Explore ${p.name}`}
            >
              <Scene tile={scenes[p.id]?.[0] ?? 17} />
            </Link>
            <div className="cv-line">
              <h3>
                <Link href={`/projects/#${p.id}`}>{p.name}</Link>
              </h3>
              <div className="cv-links">
                {p.liveUrl && (
                  <a href={p.liveUrl}>{p.id === "nepse-floorsheet" ? "Dataset" : "Live project"}</a>
                )}
                {p.githubUrl && <a href={p.githubUrl}>Source code</a>}
              </div>
            </div>
            <p>{p.tagline}</p>
            <p className="tech">{p.techStack.join(" · ")}</p>
            <details className="no-print">
              <summary>Project highlights</summary>
              <p>{p.description}</p>
              <ul>
                {p.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </div>
        ))}
      </section>
    </article>
  );
}
