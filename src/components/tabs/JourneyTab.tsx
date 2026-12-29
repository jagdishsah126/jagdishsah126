import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

export default function JourneyTab() {
  const { personal, journey } = PORTFOLIO_DATA;
  return (
    <>
      <header className="page-intro about-intro">
        <div>
          <p className="kicker">About Jagdish Sah</p>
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
        <Image src={personal.formalPhoto} width={185} height={229} alt="Jagdish Sah" priority />
      </header>
      <ol>
        {journey.map((step, index) => (
          <li className="split ruled" key={step.location}>
            <div>
              <p className="kicker">
                Stop 0{index + 1} · {step.period}
              </p>
              <h2 className="display">{step.location.split(",")[0]}</h2>
            </div>
            <div>
              <p>{step.description}</p>
              <p className="stack">{step.learnings.join(" · ")}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="split ruled">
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
        <p>{personal.aiPhilosophy.description}</p>
      </div>
    </>
  );
}
