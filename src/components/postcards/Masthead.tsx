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
      data-home={pathname === "/"}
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
        <svg aria-hidden="true" viewBox="0 0 44 48" width="38">
          <path
            d="M21 46Q19 24 31 13M23 38Q15 28 9 26M24 29Q31 24 38 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
          />
          <path
            fill="currentColor"
            d="M21 35Q6 37 2 20Q18 20 21 35M24 29Q32 15 44 20Q38 32 24 29M20 23Q8 19 12 5Q23 10 20 23"
          />
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse
              key={a}
              transform={"rotate(" + a + " 31 12)"}
              cx="31"
              cy="6"
              rx="4.7"
              ry="6"
              fill="var(--petal)"
            />
          ))}
          <circle cx="31" cy="12" r="3.3" fill="#ffda73" />
        </svg>
        <span>
          Forest <em>Notes</em>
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
