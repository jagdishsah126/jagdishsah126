import Scene from "../Scene";
import ForestFrame from "../ForestFrame";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import portrait from "../../../public/jagdish.webp";
import JourneyAlbum from "../postcards/JourneyAlbum";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

export default function JourneyTab() {
  const { personal, journey } = PORTFOLIO_DATA;
  return (
    <>
      <ForestFrame>
        <header className="page-intro about-intro panorama">
          <div>
            <p className="kicker">My roots · About Jagdish Sah</p>
            <h1 className="display">
              My journey <em>through Nepal</em>
            </h1>
            <p>
              I grew up speaking Maithili in a family from Bishnupur, Siraha. These days I study
              computer engineering in Pokhara and build software for the people around me.
            </p>
            <Link href="/cv/" className="text-link">
              View my CV <ArrowRight size={16} />
            </Link>
          </div>
          <figure className="journey-photo">
            <Image
              src={portrait}
              sizes="(max-width: 760px) 164px, 264px"
              alt="Jagdish Sah smiling on a bench beneath the trees"
              priority
            />
            <figcaption className="hand">Jagdish Sah</figcaption>
          </figure>
        </header>
      </ForestFrame>
      <nav className="journey-stops" aria-label="Jump to a stop">
        {journey.map((step, i) => (
          <a key={step.anchor} href={"#" + step.anchor}>
            <Scene tile={[4, 0, 12, 6, 14][i] ?? 17} />
            <strong>
              <span aria-hidden="true">0{i + 1}</span>
              {step.location.split(",")[0]}
            </strong>
          </a>
        ))}
      </nav>
      <ol>
        {journey.map((step, index) => (
          <li className="ruled journey-stop" id={step.anchor} key={step.anchor}>
            <div className="split">
              <div>
                <p className="kicker">
                  Stop 0{index + 1} · {step.period}
                </p>
                <h2 className="display">{step.location.split(",")[0]}</h2>
              </div>
              <div>
                <p>{step.description}</p>
                {step.related && (
                  <Link className="text-link" href={step.related.href}>
                    {step.related.label} <ArrowRight size={16} />
                  </Link>
                )}
              </div>
            </div>
            {step.album && <JourneyAlbum album={step.album} />}
            {journey[index + 1] && (
              <a className="next-stop" href={"#" + journey[index + 1].anchor}>
                Next · {journey[index + 1].location.split(",")[0]} <ArrowRight size={16} />
              </a>
            )}
          </li>
        ))}
      </ol>
      <div className="split ruled" id="father">
        <h2 className="display">My father</h2>
        <p>{personal.fatherTribute.description}</p>
      </div>
      <div className="split ruled">
        <h2 className="display">Languages</h2>
        <dl className="languages">
          {personal.languages.map((lang) => (
            <div key={lang.name}>
              <dt>{lang.name}</dt>
              <dd>
                {lang.role} · {lang.level}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="split ruled">
        <h2 className="display">Working with AI</h2>
        <div>
          <p>{personal.aiPhilosophy.description}</p>
          <Link className="text-link" href="/spaces/">
            Explore my GitHub accounts <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </>
  );
}
