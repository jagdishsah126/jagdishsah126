import FlowLab from "../workbench/FlowLab";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import chart from "../../../profile/broker-flow.jpg";
import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
import { Cover } from "../workbench/Frame";

export default function NepseTab() {
  const archive = data.planets.find((p) => p.id === "nepse-floorsheet")!;
  const viewer = data.moons.find((p) => p.id === "floorsheet-visual")!;
  return (
    <>
      <Cover kicker="03 / Nepal Stock Exchange" title="Market" accent="notes.">
        Every day of trading leaves a record. I archive those records and build
        tools to follow the flow of shares through Nepal’s brokers.
      </Cover>
      <div className="split">
        <aside>
          <small>01 / Collect</small>
          <h2>Daily trades</h2>
          <p>
            My Python pipeline saves the daily NEPSE floorsheet as CSV files in
            a public archive.
          </p>
          <a className="inkLink" href={archive.liveUrl}>
            Browse the data <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href={archive.githubUrl}>
            Pipeline source <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </aside>
        <section>
          <small>02 / Explore</small>
          <h2>Broker flow</h2>
          <p>
            Start with a stock to compare brokers, or pick a broker to see its
            activity across stocks. A broker represents many clients, so the
            chart can’t identify an individual buyer.
          </p>
          <a href={viewer.liveUrl} className="chart">
            <Image
              src={chart}
              alt="Example NEPSE broker flow chart over 60 trading days"
              unoptimized
            />
          </a>
          <div className="actions">
            <a className="letter" href={viewer.liveUrl}>
              Open viewer <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={viewer.githubUrl}>
              Source code <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <small>Example from the archive · no live prices</small>
        </section>
      </div>
      <FlowLab />
      <div className="ledger">
        <small>03 / My approach</small>
        <h2>Research notebook</h2>
        <p>{data.nepse.tradingStyle}</p>
        {data.nepse.philosophyPoints.map((point, i) => (
          <details key={point.title}>
            <summary>
              0{i + 1} &nbsp; {point.title}
            </summary>
            <p>{point.desc}</p>
          </details>
        ))}
        <p>
          My private tools include the Nepse_Data screener and My_Nepse_Diary
          trading journal. I’m also experimenting with storing floorsheets in
          CockroachDB and moving my dashboards to Next.js.
        </p>
        <div className="actions">
          <Link href="/topics/nepse-tools/">My tools →</Link>
          <Link href="/topics/nepse-view/">Market view →</Link>
          <Link href="/topics/nepse-strategy/">Strategy →</Link>
        </div>
        <small>Personal research only. This is not investment advice.</small>
      </div>
    </>
  );
}
