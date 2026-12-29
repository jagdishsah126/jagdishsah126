import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "../../data/portfolioData";
import brokerFlow from "../../../profile/broker-flow.jpg";

export default function NepseTab() {
  const { nepse } = PORTFOLIO_DATA;
  const tools = ALL_PROJECT_BODIES.filter((project) => project.category === "data");
  const viewer = tools.find((project) => project.id === "floorsheet-visual");

  return (
    <>
      <header className="page-intro">
        <p className="kicker">Nepal Stock Exchange</p>
        <h1 className="display">
          NEPSE <em>research</em>
        </h1>
        <p>
          I archive daily trades and plot the shares bought and sold through each broker. A broker
          can represent many clients, so I read the chart alongside price and volume.
        </p>
      </header>
      <div className="split ruled">
        <div>
          <h2 className="display">Broker flow</h2>
          <p>Choose a stock to compare brokers, or choose a broker to see the stocks it traded.</p>
          {viewer?.liveUrl && (
            <a href={viewer.liveUrl} className="text-link">
              Open the viewer <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <Image
          src={brokerFlow}
          sizes="(max-width: 760px) 90vw, 610px"
          alt="The broker flow viewer plotting cumulative net share quantities for a stock over 60 trading days"
        />
      </div>
      <section className="split ruled">
        <h2 className="display">Tools &amp; data</h2>
        <div className="reading-list">
          {tools.map((tool) => (
            <Link key={tool.id} href={`/projects/#${tool.id}`}>
              {tool.name} {tool.privateSource && "(private)"} <ArrowRight size={17} />
            </Link>
          ))}
          <a href="https://github.com/DayaSah">
            Database experiments on GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
      <section className="split ruled">
        <div>
          <h2 className="display">My approach</h2>
          <p>{nepse.tradingStyle}</p>
          <p className="stack">Personal observations only. I’m not a licensed financial adviser.</p>
          <Link className="text-link" href="/topics/nepse-tools/">
            Read my notes <ArrowRight size={16} />
          </Link>
        </div>
        <div className="notes-list">
          {nepse.philosophyPoints.map((point) => (
            <div key={point.title}>
              <h3>{point.title}</h3>
              <p>{point.desc}</p>
            </div>
          ))}
          <div>
            <h3>What I’m building next</h3>
            <p>{nepse.v2Vision}</p>
          </div>
        </div>
      </section>
    </>
  );
}
