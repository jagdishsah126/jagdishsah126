import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, ArrowDown, FileText } from "lucide-react";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "@/data/portfolioData";
import { TOPICS } from "@/data/topics";
import Desk, { Location } from "./Desk";
import Canteen from "./Canteen";
import chart from "../../../profile/broker-flow.jpg";
import meal from "../../../profile/canteen.gif";
import moon from "../../../profile/moon.jpg";

const selected = [
  {
    id: "floorsheet-visual",
    label: "Data engineering",
    title: "NEPSE Broker Flow",
    picture: chart,
    about:
      "Follow a stock across brokers using my daily archive of Nepal Stock Exchange trades.",
  },
  {
    id: "canteen-pwa",
    label: "Campus life",
    title: "WRC Canteen",
    picture: meal,
    about:
      "An offline meal tracker for my hostel, with bills that follow the Nepali calendar.",
  },
  {
    id: "the-moon",
    label: "Interactive poetry",
    title: "The Lit Side",
    picture: moon,
    about:
      "A poem in six movements about two people on opposite sides of a wall.",
  },
];
export default function Home() {
  const { personal } = PORTFOLIO_DATA;
  return (
    <>
      <section className="bench">
        <div className="headline">
          <Location />
          <h1>
            Jagdish <br />
            Sah<span>.</span>
          </h1>
          <p>
            I study computer engineering at IOE&nbsp;WRC. I build tools for
            Nepal’s stock market and my campus canteen.
          </p>
          <div className="actions">
            <a className="letter" href="#selected">
              Explore my work <ArrowDown size={17} />
            </a>
            <Link className="outlineLink" href="/cv/">
              <FileText size={17} /> View CV
            </Link>
          </div>
        </div>
        <Desk />
      </section>
      <section id="selected">
        <div className="line">
          <h2>
            Selected work<span>.</span>
          </h2>
          <Link href="/projects/">
            All {ALL_PROJECT_BODIES.length} projects <ArrowRight size={17} />
          </Link>
        </div>
        <div className="reel">
          {selected.map((item, i) => {
            const project = ALL_PROJECT_BODIES.find((p) => p.id === item.id);
            return (
              <article key={item.id}>
                <Link
                  href={"/projects/#" + item.id}
                  className="still"
                  aria-label={"Details for " + item.title}
                >
                  <Image
                    unoptimized
                    src={item.picture}
                    alt={item.title + " interface"}
                  />
                </Link>
                <small>
                  0{i + 1} / {item.label}
                </small>
                <h3>
                  <Link href={"/projects/#" + item.id}>{item.title}</Link>
                </h3>
                <p>{item.about}</p>
                <p><strong>Try it </strong>{item.id === "floorsheet-visual"
                  ? "Choose a stock and compare cumulative net shares across brokers over the same dates."
                  : item.id === "canteen-pwa"
                  ? "Compare a day’s meal choices with the monthly bill. The ledger works offline."
                  : "Move through the six scenes at your own pace and watch the light change."}</p>
                {project?.liveUrl && (
                  <a href={project.liveUrl}>
                    Open live <ArrowUpRight size={16} />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </section>
      <section className="try">
        <div>
          <small>Live demo / 01</small>
          <h2>
            What’s for <em>dinner?</em>
          </h2>
          <p>
            I built WRC Canteen to track hostel meals offline. Try a smaller
            version here. Add masu and an omelette to a day’s meals and watch
            the bill change.
          </p>
          <Link href="/projects/#canteen-pwa" className="inkLink">
            See how the tracker works <ArrowRight size={16} />
          </Link>
        </div>
        <Canteen />
      </section>
      <section className="after">
        <Image
          src="/jagdish.webp"
          width={340}
          height={440}
          unoptimized
          alt="Jagdish outdoors in Nepal"
        />
        <div>
          <small>Beyond the screen</small>
          <h2>
            From Siraha <br />
            to <em>Pokhara.</em>
          </h2>
          <p>
            My father is a science teacher. Growing up in Bardiya, I learned
            from him to ask how things work. That question followed me all the
            way to engineering school.
          </p>
          <Link className="inkLink" href="/about/">
            The journey in photos →
          </Link>
        </div>
      </section>
      <section className="journal">
        <small>From my notebook</small>
        {TOPICS.flatMap((topic) =>
          topic.posts.map((post) => (
            <Link
              key={topic.slug + post.slug}
              href={"/topics/" + topic.slug + "/" + post.slug + "/"}
            >
              <h3>{post.title}</h3>
              <ArrowUpRight />
            </Link>
          )),
        )}
        <div className="actions">
          <Link href="/topics/">Browse all writing →</Link>
          <a href={personal.githubMain}>
            GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
