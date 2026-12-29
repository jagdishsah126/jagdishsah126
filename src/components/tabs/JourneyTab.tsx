import Album from "../nocturne/Album";
import Link from "next/link";
import Image from "next/image";
import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
import { Cover } from "../nocturne/Frame";

export default function JourneyTab() {
  const { personal, journey } = data;
  return (
    <>
      <Cover
        kicker="01  /  About Jagdish"
        title="The long"
        accent="way home."
      >
        My first science teacher was my father. From Bardiya to Pokhara, I’ve
        kept asking the question I learned to ask around him. How does that
        work?
      </Cover>
      <div className="split">
        <aside>
          <Image
            className="portrait"
            src={personal.formalPhoto}
            width={190}
            height={236}
            alt="Jagdish Sah"
            unoptimized
          />
          <h2>{personal.name}</h2>
          <small>{personal.hometown}</small>
          <p>{personal.languages.map((l) => l.name).join(" · ")}</p>
          <Link className="inkLink" href="/cv/">
            View my CV →
          </Link>
        </aside>
        <div className="itinerary">
          {journey.map((j, i) => (
            <section key={j.period}>
              <small>
                0{i + 1} / {j.period}
              </small>
              <h3>{j.location}</h3>
              <p>{j.description}</p>
              <details>
                <summary>What I took with me</summary>
                <ul>
                  {j.learnings.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </details>
            </section>
          ))}
        </div>
      </div>
      <Album/>
<div className="paperNote">
        <small>Dedication</small>
        <h2>For my father.</h2>
        <p>{personal.fatherTribute.description}</p>
      </div>
      <div className="reading">
        <h2>How I build today</h2>
        <p>{personal.aiPhilosophy.description}</p>
        <Link className="inkLink" href="/projects/">
          Visit the workbench →
        </Link>
      </div>
    </>
  );
}
