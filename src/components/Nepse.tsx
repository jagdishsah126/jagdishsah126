import { NEPSE } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Nepse() {
  return (
    <section id="nepse" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>04 / NEPSE</span>
        <i />
        <span>INDEX 04 — 06</span>
      </div>

      <Reveal className="section-head" delay={40}>
        <span className="section-kicker">Market Methodology</span>
        <h2 className="section-title">
          Trade the record, <span className="metal">not the rumour.</span>
        </h2>
        <p className="section-desc">{NEPSE.summary}</p>
        <span className="nepse-style">
          <span className="dot" aria-hidden="true" />
          {NEPSE.tradingStyle}
        </span>
      </Reveal>

      <div className="nepse-grid">
        {NEPSE.philosophyPoints.map((point, index) => (
          <Reveal key={point.title} delay={70 + index * 50}>
            <article className="card nepse-card">
              <span className="nepse-index">0{index + 1}</span>
              <h3 className="nepse-title">{point.title}</h3>
              <p className="nepse-desc">{point.desc}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={130}>
        <div className="nepse-vision">
          <div>
            <span className="callout-label">Next horizon</span>
            <h3 className="nepse-vision-title">The V2 market engine</h3>
          </div>
          <p>{NEPSE.v2Vision}</p>
        </div>
      </Reveal>
    </section>
  );
}
