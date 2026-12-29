import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

export default function DigitalSpacesTab() {
  return (
    <>
      <header className="page-intro">
        <p className="kicker">Code on GitHub</p>
        <h1 className="display">
          Digital <em>spaces</em>
        </h1>
        <p>
          I keep my portfolio, early experiments, market research and AI collaborations in separate
          accounts. Here’s where to find each one.
        </p>
      </header>
      {PORTFOLIO_DATA.spaces.map((space) => (
        <section className="split ruled" key={space.id}>
          <div>
            <p className="kicker">{space.badge}</p>
            <h2 className="display">{space.account}</h2>
            <a href={space.url} className="text-link" rel="me">
              View profile <ArrowUpRight size={16} />
            </a>
          </div>
          <div>
            <p>{space.description}</p>
            <p className="stack">{space.notableRepos.join(" · ")}</p>
          </div>
        </section>
      ))}
    </>
  );
}
