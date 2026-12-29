"use client";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { useEffect, useState, useRef } from "react";
import { ALL_PROJECT_BODIES } from "@/data/portfolioData";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const day = 86400000;
const month = 29.530588853;
const epoch = Date.UTC(2000, 0, 6, 18, 14);
const names = [
  "New moon",
  "Waxing crescent",
  "First quarter",
  "Waxing gibbous",
  "Full moon",
  "Waning gibbous",
  "Last quarter",
  "Waning crescent",
];
const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  hour: "2-digit",
  minute: "2-digit",
});
const calendar = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  month: "short",
  day: "numeric",
});

// Mean synodic cycle: an illustrative phase, not an ephemeris.
export function phaseAt(t: number) {
  const cycles = (t - epoch) / (month * day);
  const f = cycles - Math.floor(cycles);
  const cos = Math.cos(f * 2 * Math.PI);
  const width = Math.max(0.001, Math.abs(cos) * 48);
  const lit = f < 0.5 ? 1 : 0;
  const sweep = cos > 0 ? 1 - lit : lit;
  return {
    name: names[
      Math.abs(4 * f - Math.round(4 * f)) < 0.07
        ? (2 * Math.round(4 * f)) % 8
        : 2 * Math.floor(4 * f) + 1
    ],
    pct: Math.round(50 * (1 - cos)),
    path:
      "M50 2 A48 48 0 0 " +
      lit +
      " 50 98 A" +
      width +
      " 48 0 0 " +
      sweep +
      " 50 2Z",
  };
}
export default function Moon() {
  const guide = useRef<HTMLDialogElement>(null);
  const poem = ALL_PROJECT_BODIES.find((p) => p.id === "the-moon");
  const [time, set] = useState<number>();
  const [offset, move] = useState(0);
  useEffect(() => {
    set(Date.now());
    const timer = setInterval(() => set(Date.now()), 15000);
    return () => clearInterval(timer);
  }, []);
  const t = (time ?? epoch) + offset * day;
  const phase = phaseAt(t);
  return (
    <>
      <div className="local">
        <i /> Pokhara, Nepal <span>·</span> {time ? clock.format(time) : "—"}{" "}
        NPT
      </div>
      <button
        className="planet"
        title="Explore the lunar cycle"
        aria-label="Explore the lunar cycle"
        onClick={() => guide.current?.showModal()}
      >
        <svg viewBox="0 0 100 100">
          <defs>
            <radialGradient id="rim" cx=".36" cy=".35" r=".7">
              <stop stopColor="#fffceb" />
              <stop offset="1" stopColor="#d7bc94" />
            </radialGradient>
            <filter id="mineral">
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".075"
                numOctaves="5"
                seed="7"
              />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <clipPath id="disc">
              <circle cx="50" cy="50" r="48" />
            </clipPath>
          </defs>
          <circle
            cx="50"
            cy="50"
            r="48"
            fill="#0c1b32"
            stroke="#fee2ab"
            strokeOpacity=".3"
            strokeWidth=".6"
          />
          {time && <path fill="url(#rim)" d={phase.path} />}
          <g clipPath="url(#disc)">
            <rect
              width="100"
              height="100"
              opacity=".26"
              filter="url(#mineral)"
            />
          </g>
        </svg>
      </button>
      <dialog ref={guide} className="moonGuide" aria-label="Lunar cycle">
        <div className="line">
          <small>Pokhara · Nepal time</small>
          <button
            aria-label="Close lunar cycle"
            onClick={() => guide.current?.close()}
          >
            <X />
          </button>
        </div>
        <h2>
          The moon, <em>night by night.</em>
        </h2>
        <p>
          Choose a night to change the moon above the lake. The phases are
          estimates based on a 29.53-day cycle.
        </p>
        <div className="week">
          {Array.from({ length: 7 }, (_, i) => {
            const n = Math.max(-30, Math.min(24, offset - 3)) + i;
            const date = (time ?? epoch) + n * day;
            const state = phaseAt(date);
            return (
              <button
                key={n}
                aria-label={calendar.format(date) + " " + state.name}
                aria-pressed={offset === n}
                onClick={() => move(n)}
              >
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle cx="50" cy="50" r="48" fill="#293d53" />
                  <path d={state.path} fill="#ffe8bd" />
                </svg>
                {calendar.format(date)}
              </button>
            );
          })}
        </div>
        <label htmlFor="lunarRange">
          {calendar.format(t)} · {phase.name} · {phase.pct}% lit
        </label>
        <input
          id="lunarRange"
          type="range"
          min="-30"
          max="30"
          value={offset}
          onChange={(e) => move(Number(e.target.value))}
          aria-valuetext={calendar.format(t) + " " + phase.name}
        />
        <div className="line">
          <button onClick={() => move(0)}>Reset to today</button>
          <button className="letter" onClick={() => guide.current?.close()}>
            See the sky
          </button>
        </div>
        {poem?.liveUrl && (
          <a className="inkLink" href={poem.liveUrl}>
            Read The Lit Side <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        )}
      </dialog>
      <div className="lunar">
        <button
          className="phaseInfo"
          aria-live="polite"
          aria-haspopup="dialog"
          onClick={() => guide.current?.showModal()}
        >
          <small>
            {offset === 0 ? "Tonight" : calendar.format(t)} · Approx.{" "}
            {time ? phase.pct : "—"}% lit
          </small>
          <span>
            {time ? phase.name : "Lunar phase"}
            <ChevronDown size={14} />
          </span>
        </button>
        <div className="days">
          <button
            aria-label="Previous night"
            onClick={() => move((n) => n - 1)}
            disabled={offset <= -30}
          >
            <ChevronLeft size={20} />
          </button>
          <button onClick={() => move(0)} disabled={!offset}>
            Today
          </button>
          <button
            aria-label="Next night"
            onClick={() => move((n) => n + 1)}
            disabled={offset >= 30}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </>
  );
}
