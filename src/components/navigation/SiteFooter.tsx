import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../../data/portfolioData";

const { personal } = PORTFOLIO_DATA;
const sections = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/projects/", "Projects"],
  ["/topics/", "Writing"],
  ["/nepse/", "NEPSE"],
  ["/spaces/", "Spaces"],
  ["/universe/", "Planetarium"],
  ["/cv/", "CV"],
  ["/contact/", "Contact"],
];

export default function SiteFooter() {
  return (
    <footer className="site-end sheet no-print" id="write">
      <div className="signoff">
        <div>
          <p className="kicker">Return address · {personal.hometown}</p>
          <h2 className="display">
            Write <em>back.</em>
          </h2>
        </div>
        <div>
          <a className="email-link" href={`mailto:${personal.email}`}>
            {personal.email} <ArrowUpRight />
          </a>
          <div className="inline-links">
            <a href={personal.githubMain} rel="me">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/jagdishsah/" rel="me">
              LinkedIn
            </a>
            <a href="https://www.instagram.com/jagdish___sah/" rel="me">
              Instagram
            </a>
            <a href="https://www.facebook.com/jagdish.sah.king/" rel="me">
              Facebook
            </a>
          </div>
        </div>
      </div>
      <nav aria-label="Site sections" className="inline-links">
        {sections.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </nav>
    </footer>
  );
}
