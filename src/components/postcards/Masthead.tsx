"use client";

import Sakura from "../../app/Sakura";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Mail, Menu, X } from "lucide-react";

const sections = [
  ["Keepsakes", "/projects/"],
  ["My story", "/about/"],
  ["Emotions", "/topics/"],
  ["Love CV", "/cv/"],
  ["Write back", "/contact/"],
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
        <svg width="32" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 39Q2 23 8 14Q15 5 24 16Q33 5 40 14Q46 23 24 39" fill="currentColor"/><path d="M23 18Q19 28 31 27Q20 35 17 24Q16 20 23 18" fill="#541930"/></svg>
        <span>Love <em>Letters</em></span>
      </Link>
      <Sakura />
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />} {open ? "Close" : "Menu"}
      </button>
      <nav aria-label="Love Letters" id="main-nav" data-open={open}>
        {sections.map(([label, href]) => (
          <Link
            key={href}
            href={href}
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
