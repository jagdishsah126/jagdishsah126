"use client";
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
  ].filter((i) =>
    [i.name, i.terms, i.type]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  function show() {
    search("");
    modal.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    function open(e: KeyboardEvent) {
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
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                modal.current?.close();
              }
              if (e.key === "Enter") modal.current?.querySelector("a")?.click();
            }}
          />
          <button
            aria-label="Close search"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="results">
          {!items.length && (
            <p role="status">No matches. Try Python, moon or CV.</p>
          )}
          {items.map((i) => (
            <Link
              key={i.url}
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
              <span>{i.name}</span>
              <ArrowUpRight size={16} />
            </Link>
          ))}
        </div>
      </dialog>
    </>
  );
}
