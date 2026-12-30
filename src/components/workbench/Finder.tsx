"use client";
import { matches } from "./search";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Search, X, ArrowUpRight } from "lucide-react";
import { ALL_PROJECT_BODIES } from "@/data/portfolioData";
import { TOPICS } from "@/data/topics";

export default function Finder({
  routes,
  closeMenu,
}: {
  routes: string[][];
  closeMenu: () => void;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, search] = useState("");
  const [cursor, select] = useState(0);
  const results = useRef<HTMLDivElement>(null);
  const items = [
    ...[["Home", "/"], ...routes, ["Contact", "/contact/"]].map(
      ([name, url]) => ({ name, url, type: "Page", terms: "" }),
    ),
    ...TOPICS.flatMap((t) => [
      {
        name: t.title,
        url: "/topics/" + t.slug + "/",
        type: "Topic",
        terms: t.tagline,
      },
      ...t.posts.map((p) => ({
        name: p.title,
        url: "/topics/" + t.slug + "/" + p.slug + "/",
        type: "Article",
        terms: p.summary,
      })),
    ]),
    ...ALL_PROJECT_BODIES.map((p) => ({
      name: p.name,
      url: "/projects/#" + p.id,
      type: "Project",
      terms: [p.codename, ...p.techStack, p.tagline].join(" "),
    })),
  ].filter((i) => matches(query, [i.name, i.terms, i.type]));
  function navigate(delta: number) {
    if (!items.length) return;
    const next = (cursor + delta + items.length) % items.length;
    select(next);
    results.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }
  function show() {
    search("");
    select(0);
    if (results.current) results.current.scrollTop = 0;
    modal.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function open(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        show();
      }
    }
    window.addEventListener("keydown", open);
    return () => window.removeEventListener("keydown", open);
  }, []);
  return (
    <>
      <button
        className="find"
        aria-label="Search portfolio"
        title="Search (Ctrl or ⌘ K)"
        onClick={show}
      >
        <Search size={19} />
      </button>
      <dialog ref={modal} className="finder" aria-label="Search portfolio">
        <div className="line">
          <input
            ref={input}
            type="search"
            placeholder="Find a project, page or article"
            aria-label="Search portfolio"
            value={query}
            aria-controls="matches"
            aria-describedby="searchCount"
            onChange={(e) => {
              search(e.target.value);
              select(0);
              if (results.current) results.current.scrollTop = 0;
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                modal.current?.close();
              }
              if (e.nativeEvent.isComposing) return;
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                navigate(e.key === "ArrowDown" ? 1 : -1);
              }
              if (e.key === "Enter") {
                e.preventDefault();
                results.current?.querySelectorAll("a")[cursor]?.click();
              }
            }}
          />
          <button
            aria-label="Close search"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <small id="searchCount" role="status">
          {items.length} results · ↑ ↓ choose · Enter opens{" "}
          <span className="sr-only">{items[cursor]?.name}</span>
        </small>
        <div className="results" id="matches" ref={results}>
          {!items.length && (
            <p role="status">No matches. Try Python, moon or CV.</p>
          )}
          {items.map((i, index) => (
            <Link
              key={i.url}
              data-picked={cursor === index}
              href={i.url}
              onClick={() => {
                modal.current?.close();
                closeMenu();
                if (
                  i.type === "Project" &&
                  location.pathname === "/projects/"
                ) {
                  window.dispatchEvent(
                    new CustomEvent("select-project", {
                      detail: i.url.split("#")[1],
                    }),
                  );
                }
              }}
            >
              <small>{i.type}</small>
              <span>{i.name.replace(/[_-]/g, " ")}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </dialog>
    </>
  );
}
