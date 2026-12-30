"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS, STATS } from "@/data/portfolio";

const previews = [
  {
    id: "floorsheet-visual",
    name: "Broker Flow",
    label: "Markets",
    media: "broker-flow.jpg",
    alt: "NEPSE Broker Flow Visualizer showing cumulative net shares by broker",
    prompt:
      "Pick one stock and compare daily and cumulative quantities. A steep rise can come from a single busy session.",
  },
  {
    id: "canteen-pwa",
    name: "WRC Canteen",
    label: "Campus",
    media: "canteen.gif",
    alt: "Screen recording of the WRC meal tracker and monthly bill",
    prompt:
      "See how I track hostel meals offline. Add an omelette and a portion of masu, then check the monthly bill.",
  },
  {
    id: "the-moon",
    name: "The Lit Side",
    label: "Creative",
    media: "moon.jpg",
    alt: "The Lit Side landing page with a half-lit moon",
    prompt:
      "An interactive poem in six movements. Tap the wall in the first scene and try dragging the moon.",
  },
].map((preview) => ({
  ...preview,
  project: PROJECTS.find((project) => project.id === preview.id)!,
}));

export default function Hero() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const [playing, play] = useState(false);
  const current = previews[selected];
  const video = current.media.endsWith(".gif");

  useEffect(() => {
    function sync() {
      const id = new URLSearchParams(location.search).get("preview");
      const index = previews.findIndex(item => item.id === id);
      if (index >= 0) open(index);
    }
    sync();
  }, []);

  function open(index: number) {
    const url = new URL(location.href);
    url.searchParams.set("preview", previews[index].id);
    history.replaceState(history.state, "", url);
    select(index);
    play(!window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches);
    const modal = dialog.current;
    if (modal && !modal.open) modal.showModal();
    modal?.scrollTo(0, 0);
  }

  return (
    <section id="hero" className="hero shell">
      <div className="hero-stage">
        <div className="hero-left">
          <p className="hero-location">
            <span className="dot" aria-hidden="true" /> Pokhara, Nepal · IOE WRC
          </p>
          <h1 className="hero-name">
            Jagdish <span className="metal">Sah</span>
          </h1>
          <p className="hero-desc">
            I study <strong>computer engineering</strong> and build tools for the places I know
            best, from Nepal’s stock exchange to my hostel canteen.
          </p>
          <div className="hero-actions">
            <a href="#matrix" className="btn btn-gold">
              Explore projects ↓
            </a>
            <a href={PROFILE.canonicalWebsite + "/cv/"} className="btn btn-ghost">
              View CV ↗
            </a>
          </div>
        </div>
        <div className="orbit" role="group" aria-label="Project previews">
          <div className="orbit-rim" aria-hidden="true" />
          <img
            src="/media/github-avatar.webp"
            alt="Jagdish Sah"
            className="portrait-img"
            width={460}
            height={460}
            fetchPriority="high"
            decoding="async"
          />
          {previews.map((preview, index) => (
            <button
              className="satellite"
              key={preview.id}
              type="button"
              aria-haspopup="dialog"
              aria-label={preview.label + " · Preview " + preview.name}
              onClick={() => open(index)}
            >
              <svg viewBox="0 0 20 23" width="21" height="24" aria-hidden="true">
                <path
                  d="M2 2L18 15L10 15L5 21Z"
                  stroke="#06101a"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  fill="currentColor"
                />
              </svg>
              <span>
                <b>{preview.label} ↗</b>
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="hero-stats">
        {STATS.map((stat) => (
          <div className="stat" key={stat.label}>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>
      <dialog
        className="preview"
        ref={dialog}
        aria-labelledby="preview-title"
        onClose={() => {
          play(false);
          const url = new URL(location.href);
          url.searchParams.delete("preview");
          history.replaceState(history.state, "", url);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="preview-inner">
          <div className="preview-tools">
            <span className="section-kicker">Preview / 0{selected + 1}</span>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label="Close preview"
            >
              ✕
            </button>
          </div>
          <h2 id="preview-title" aria-live="polite">
            {current.name}
          </h2>
          <p>{current.prompt}</p>
          <div className="preview-screen">
            {video && !playing && <img src="/media/meal.jpg" alt="Daily hostel meal tracker" />}
            {(!video || playing) && (
              <img src={"/media/" + current.media} alt={current.alt} loading="lazy" />
            )}
            {video && (
              <button className="btn btn-ghost" type="button" onClick={() => play(!playing)}>
                {playing ? "Stop demo" : "Play demo"}
              </button>
            )}
          </div>
          <div className="preview-tools">
            <a
              href={current.project.liveUrl}
              className="btn btn-gold"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live ↗
            </a>
            <button type="button" onClick={() => open((selected + 1) % previews.length)}>
              Next project →
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
