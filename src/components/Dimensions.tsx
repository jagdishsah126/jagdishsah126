import { GITHUB_SPACES, SOCIAL_LINKS } from "@/data/portfolio";
import Reveal from "./Reveal";

export default function Dimensions() {
  return (
    <section id="dimensions" className="section shell">
      <div className="rule" aria-hidden="true">
        <span>05 / SPACES</span>
        <i />
        <span>INDEX 05 — 06</span>
      </div>

      <Reveal className="section-head" delay={40}>
        <span className="section-kicker">The 5 GitHub Dimensions</span>
        <h2 className="section-title">
          One builder, <span className="metal">five focused orbits.</span>
        </h2>
        <p className="section-desc">
          Rather than mixing every prototype, college assignment, financial experiment
          and AI script into one profile, my work is partitioned by purpose across five
          accounts.
        </p>
      </Reveal>

      <div className="spaces-grid">
        {GITHUB_SPACES.map((space, index) => (
          <Reveal key={space.id} delay={60 + index * 45}>
            <article className="card space-card">
              <div className="space-head">
                <span className="space-mark" aria-hidden="true">
                  @
                </span>
                <div>
                  <span className="space-role">{space.role}</span>
                  <h3 className="space-username">
                    <a href={space.url} target="_blank" rel="me noopener noreferrer">
                      @{space.username}
                    </a>
                  </h3>
                </div>
                <span className="space-badge">{space.badge}</span>
              </div>

              <p className="space-focus">{space.focus}</p>
              <p className="space-bio">{space.bio}</p>

              <div className="space-repos" aria-label={`Notable repositories from @${space.username}`}>
                {space.repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={`${space.url}/${repo.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="space-repo"
                  >
                    <span>{repo.name}</span>
                    <em>{repo.language}</em>
                  </a>
                ))}
              </div>

              <a
                href={space.url}
                target="_blank"
                rel="me noopener noreferrer"
                className="card-link space-link"
              >
                Explore github.com/{space.username} →
              </a>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={140}>
        <div className="subhead">
          <h3 className="subhead-title">Same builder, other networks</h3>
          <a
            href="https://url.jagdishsah.com.np/"
            target="_blank"
            rel="noopener noreferrer"
            className="card-link"
          >
            All links hub →
          </a>
        </div>
        <div className="social-grid">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel={link.href.startsWith("https://github.com") ? "me noopener noreferrer" : "noopener noreferrer"}
              className="social-card"
            >
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
