"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "flagships", label: "Systems" },
  { id: "matrix", label: "Matrix" },
  { id: "nepse", label: "NEPSE" },
  { id: "dimensions", label: "Spaces" },
  { id: "contact", label: "Contact" },
];

export default function NavDock() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["hero", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onHashChange = () => setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="dock-wrap" data-scrolled={scrolled}>
      <nav className="dock" aria-label="Main navigation" data-open={open}>
        <a href="#hero" className="brand" aria-label="Jagdish Sah — home" onClick={close}>
          <span className="brand-mark" aria-hidden="true">
            JS
          </span>
          <span className="brand-name">JAGDISH</span>
        </a>

        <div className="dock-links">
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-active={active === link.id}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="dock-status">
          <span className="pulse" aria-hidden="true" />
          <span>OPEN TO COLLAB</span>
        </div>

        <a href="#contact" className="dock-cta" onClick={close}>
          TRANSMIT
        </a>

        <button
          type="button"
          className="dock-toggle"
          aria-expanded={open}
          aria-controls="dock-menu"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </nav>

      <div id="dock-menu" className="dock-menu" data-open={open}>
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-active={active === link.id}
            aria-current={active === link.id ? "location" : undefined}
            onClick={close}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
