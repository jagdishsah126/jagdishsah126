"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";

const sections = [
  ["Projects", "/projects/"],
  ["About", "/about/"],
  ["Writing", "/topics/"],
  ["CV", "/cv/"],
  ["Contact", "/contact/"],
];

export default function Masthead() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="masthead sheet no-print"
      id="top"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Link className="wordmark" href="/" onClick={() => setOpen(false)}>
        <svg viewBox="0 0 60 44" width="54" aria-hidden="true">
          <circle cx="38" cy="13" r="11" fill="var(--red)" />
          <path fill="currentColor" d="M0 36 15 15l5 3L28 5l13 20 5-7 14 18Z" />
          <path
            fill="var(--paper)"
            d="m9 29 6-11 5 4 8-13 8 14-7-7 1 6-4-3-6 8-5-5Zm32 3 5-11 7 10-7-6Z"
          />
          <path stroke="currentColor" strokeWidth="2" d="M4 40h49" />
        </svg>
        <span>
          Postcards <em>from Nepal</em>
        </span>
      </Link>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />} {open ? "Close" : "Menu"}
      </button>
      <nav aria-label="Portfolio" id="main-nav" data-open={open}>
        {sections.map(([label, href]) => (
          <Link
            key={href}
            href={pathname === "/" && href === "/projects/" ? "#work" : href}
            aria-current={
              pathname === href ? "page" : pathname.startsWith(href) ? "location" : undefined
            }
            className={href === "/contact/" ? "pill" : undefined}
            onClick={() => setOpen(false)}
          >
            {href === "/contact/" && <Mail size={17} />} {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
