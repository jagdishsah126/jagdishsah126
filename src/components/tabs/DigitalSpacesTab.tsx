import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_DATA as data } from "@/data/portfolioData";
import { Cover, Social } from "../nocturne/Frame";
export default function DigitalSpacesTab() {
  return (
    <>
      <Cover kicker="05 / GitHub spaces" title="Four" accent="addresses.">
        My code lives across four GitHub accounts. Here’s where to find the
        project you came for, from my first experiments to the tools I use
        today.
      </Cover>
      <div className="addresses">
        {data.spaces.map((space, i) => (
          <article key={space.id}>
            <small>
              Box 0{i + 1} / {space.badge}
            </small>
            <h2>
              <a href={space.url}>
                @{space.account} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </h2>
            <p>{space.description}</p>
            <details>
              <summary>Repository index ({space.notableRepos.length})</summary>
              {space.notableRepos.map((r) =>
                space.id === "nepse" ? (
                  <p key={r}>{r}</p>
                ) : (
                  <a key={r} href={space.url + "/" + r}>
                    {r} <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ),
              )}
              {space.id === "nepse" && (
                <small>Includes private research repositories</small>
              )}
            </details>
          </article>
        ))}
      </div>
      <small>Elsewhere</small>
      <Social />
    </>
  );
}
