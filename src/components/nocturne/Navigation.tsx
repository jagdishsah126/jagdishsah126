"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { MoonStar, Mail, Menu, X } from "lucide-react";

import Finder from "./Finder";
export const routes = [
  ["Journey", "/about/"],
  ["Projects", "/projects/"],
  ["NEPSE", "/nepse/"],
  ["Writing", "/topics/"],
  ["Spaces", "/spaces/"],
  ["CV", "/cv/"],
];

export default function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => setOpen(false), [path]);
  return (
    <nav
      aria-label="Portfolio"
      className="mast"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <Link className="mark" href="/" onClick={() => setOpen(false)}>
        <MoonStar size={24} /> Nocturne
      </Link>
      <button
        className="menuSwitch"
        ref={toggle}
        aria-controls="directory"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
        {open ? "Close" : "Menu"}
      </button>
      <div id="directory" data-open={open}>
        {routes.map(([label, url]) => (
          <Link
            key={url}
            href={url}
            aria-current={path.startsWith(url) ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </div>
      <Finder routes={routes} closeMenu={() => setOpen(false)} />
      <Link className="letter" href="/contact/" onClick={() => setOpen(false)}>
        <Mail size={17} /> Contact
      </Link>
    </nav>
  );
}
