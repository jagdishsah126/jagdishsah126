import {
  CREDENTIALS,
  EDUCATION,
  NOW_ITEMS,
  PRINCIPLES,
  PROFILE,
} from "@/data/portfolio";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>01 / ABOUT</span>
        <i />
        <span>INDEX 01 — 06</span>
      </div>

      <Reveal className="section-head" delay={40}>
        <span className="section-kicker">Engineer Profile</span>
        <h2 className="section-title">
          Roots in Siraha. <span className="metal">Patterns in the data.</span>
        </h2>
        <p className="section-desc">
          I am a computer engineering student at IOE WRC Pokhara who builds tools for
          problems I actually have: missing market data, unreliable connectivity, and
          software that asks for too much.
        </p>
      </Reveal>

      <Reveal delay={90}>
        <div className="card about-grid">
          <div className="about-copy">
            <p>
              My family home is in <strong>Bishnupur, Siraha</strong>. I spent early
              childhood in <strong>Bardiya</strong>, where my father taught science — the
              first place I learned that a question is worth more than an answer.
              Schooling at Sagarmatha HSS in Mirchaiya, then{" "}
              <strong>+2 Science at Prasadi Academy</strong> in Lalitpur, then engineering
              in Pokhara.
            </p>
            <p>
              Today I work across three surfaces: <strong>data engineering</strong> for the
              Nepal Stock Exchange, <strong>offline-first web apps</strong> that hold up
              without a server, and <strong>human–AI pair programming</strong> — using
              agents to expand what one person can design and verify.
            </p>
            <blockquote className="quote">“{PROFILE.motto}”</blockquote>
          </div>

          <ul className="principles">
            {PRINCIPLES.map((item) => (
              <li className="principle" key={item.index}>
                <span className="principle-index">{item.index}</span>
                <div>
                  <h3 className="principle-title">{item.title}</h3>
                  <p className="principle-body">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={110}>
        <div className="about-extras">
          <div className="about-callouts">
            <div className="callout">
              <span className="callout-label">Roots &amp; gratitude</span>
              <h3 className="callout-title">{PROFILE.fatherTribute.title}</h3>
              <p>{PROFILE.fatherTribute.description}</p>
            </div>
            <div className="callout callout-blue">
              <span className="callout-label">Working philosophy</span>
              <h3 className="callout-title">{PROFILE.aiPhilosophy.title}</h3>
              <p>{PROFILE.aiPhilosophy.description}</p>
            </div>
          </div>

          <ul className="languages" aria-label="Languages">
            {PROFILE.languages.map((language) => (
              <li className="lang" key={language.name}>
                <strong>{language.name}</strong>
                <span>
                  {language.role} · {language.level}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={120}>
        <div className="subhead">
          <h3 className="subhead-title">
            <span className="subhead-dot" aria-hidden="true" />
            Living status
          </h3>
          <span className="mono">Now / 2026</span>
        </div>
        <div className="now-grid">
          {NOW_ITEMS.map((item) => (
            <article className="card now-card" key={item.key}>
              <span className="now-label">{item.label}</span>
              <h4 className="now-value">{item.value}</h4>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal delay={150}>
        <div className="subhead">
          <h3 className="subhead-title">Education &amp; credentials</h3>
          <span className="mono">Verified record</span>
        </div>
        <div className="credentials">
          {CREDENTIALS.map((credential) => (
            <div className="credential" key={credential.label}>
              <span className="credential-label">{credential.label}</span>
              <strong className="credential-value">{credential.value}</strong>
              <span className="credential-detail">{credential.detail}</span>
            </div>
          ))}
        </div>

        <div className="edu-grid">
          {EDUCATION.map((item) => (
            <article className="card edu-card" key={item.id}>
              <div className="edu-top">
                <span className="edu-period">{item.period}</span>
                {item.score && <span className="edu-score">{item.score}</span>}
              </div>
              <h4 className="edu-title">{item.degree}</h4>
              <p className="edu-inst">
                {item.institution} · {item.location}
              </p>
              <p className="edu-detail">{item.details}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
