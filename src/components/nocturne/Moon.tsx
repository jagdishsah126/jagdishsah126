"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
      <div className="planet" aria-hidden="true">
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
      </div>
      <div className="lunar">
        <div aria-live="polite">
          <small>
            {offset === 0 ? "Tonight" : calendar.format(t)} · Approx.{" "}
            {time ? phase.pct : "—"}% lit
          </small>
          <div>{time ? phase.name : "Lunar phase"}</div>
        </div>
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
