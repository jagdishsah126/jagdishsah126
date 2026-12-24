import About from "@/components/About";
import Contact from "@/components/Contact";
import Dimensions from "@/components/Dimensions";
import Flagships from "@/components/Flagships";
import Hero from "@/components/Hero";
import Matrix from "@/components/Matrix";
import NavDock from "@/components/NavDock";
import Nepse from "@/components/Nepse";
import { PROFILE } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="page">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <NavDock />
      <main id="main">
        <Hero />
        <About />
        <Flagships />
        <Matrix />
        <Nepse />
        <Dimensions />
        <Contact />
      </main>

      <footer className="footer shell">
        <div className="footer-inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.domain}
          </span>
          <span className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="me noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="me noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.linksHub} target="_blank" rel="noopener noreferrer">
              Links hub
            </a>
          </span>
          <span>
            Built with Next.js · Cosmic Metallic · <a href="#hero">Back to top ↑</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
