import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { ALL_PROJECT_BODIES, PORTFOLIO_DATA } from "@/data/portfolioData";
import { TOPICS } from "@/data/topics";
import Moon from "./Moon";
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
      <section className="vista">
        <Moon />
        <div className="headline">
          <h1>
            Jagdish <em>Sah</em>
          </h1>
          <p>
            I study computer engineering at IOE WRC. I build tools for Nepal’s
            stock market and for the people I share a campus with.
          </p>
          <div className="actions">
            <a className="letter" href="#selected">
              Explore my work <ArrowRight size={17} />
            </a>
            <Link href="/cv/">View CV <ArrowUpRight size={16} /></Link>
            <Link href="/about/">
              My story <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section id="selected">
        <div className="line">
          <h2>Selected work</h2>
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
                {item.id === "floorsheet-visual" && <Link className="inkLink" href="/topics/nepse-tools/my-tools/">Read how I use the charts →</Link>}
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
            My father taught science. As a child in Bardiya I got to watch him
            teach, and I’ve been taking things apart in my head ever since.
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
