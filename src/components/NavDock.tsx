"use client";

import { PROFILE } from "@/data/portfolio";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { id: "about", label: "About" },
  { id: "flagships", label: "Featured" },
  { id: "matrix", label: "Projects" },
  { id: "nepse", label: "NEPSE" },
  { id: "dimensions", label: "Spaces" },
  { id: "contact", label: "Contact" },
];

export default function NavDock() {
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sections = ["hero", ...LINKS.map((l) => l.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    let frame = 0;
    function update() {
      frame = 0;
      setScrolled(window.scrollY > 24);
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const line = Math.min(220, window.innerHeight * 0.42);
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= line)
        .pop();
      setActive(atEnd ? "contact" : (current?.id ?? "hero"));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    sections.forEach((section) => observer?.observe(section));
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const outside = (event: Event) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 761px)");
    const onHashChange = () => setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("hashchange", onHashChange);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    desktop.addEventListener("change", onHashChange);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("hashchange", onHashChange);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      desktop.removeEventListener("change", onHashChange);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header ref={header} data-banna-skip="" className="dock-wrap" data-scrolled={scrolled}>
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

        <a href={"mailto:" + PROFILE.email} className="dock-cta" onClick={close}>
          EMAIL ↗
        </a>

        <button
          type="button"
          ref={toggle}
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

      <nav aria-label="Mobile navigation" id="dock-menu" className="dock-menu" data-open={open}>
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
      </nav>
    </header>
  );
}
