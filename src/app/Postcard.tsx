"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Moon, RotateCw, Sun } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import sunrise from "../../public/phewa.webp";
import moonrise from "../../public/phewa-night.webp";

const { journey } = PORTFOLIO_DATA;
const scenes = [
  {
    src: sunrise,
    label: "Sunrise",
    icon: Sun,
    alt: "A red sailboat on Phewa Lake beneath Machhapuchhre at sunrise.",
  },
  {
    src: moonrise,
    label: "Moonrise",
    icon: Moon,
    alt: "Moonlight on Phewa Lake beneath Machhapuchhre in Pokhara.",
  },
];

function Postmark() {
  return (
    <svg className="postmark" viewBox="0 0 184 110" aria-hidden="true">
      <g stroke="currentColor" fill="none" strokeWidth="2">
        <circle cx="128" cy="55" r="50" />
        <circle cx="128" cy="55" r="46" strokeWidth="1" />
        <circle cx="128" cy="55" r="29" />
        <path id="postmark-city" d="M91 55a37 37 0 0 1 74 0" stroke="none" />
        <path id="postmark-country" d="M86 55a42 42 0 0 0 84 0" stroke="none" />
        <path d="m106 64 15-19 7 9 9-12 14 22Zm10 6h24m-19 5h14" />
        {[36, 46, 56, 66].map((y) => (
          <path key={y} d={`M2 ${y}q12 -8 24 0t24 0t24 0t24 0`} />
        ))}
      </g>
      <g fill="currentColor" textAnchor="middle">
        <text>
          <textPath href="#postmark-city" startOffset="50%">
            POKHARA
          </textPath>
        </text>
        <text>
          <textPath href="#postmark-country" startOffset="50%">
            NEPAL
          </textPath>
        </text>
        <circle cx="90" cy="59" r="2.5" />
        <circle cx="166" cy="59" r="2.5" />
        <circle cx="129" cy="40" r="4" />
      </g>
    </svg>
  );
}

export default function Postcard() {
  const [back, setBack] = useState(false);
  const [stop, setStop] = useState(0);
  const [scene, setScene] = useState(0);
  const place = journey[stop];
  const view = scenes[scene];

  return (
    <section className="postcard" aria-label="Postcard from Pokhara">
      {back ? (
        <div className="reverse" id="card-face" key="story">
          <div className="route" role="group" aria-label="Stops on my journey">
            {journey.map((step, index) => (
              <button
                key={step.location}
                aria-pressed={stop === index}
                aria-label={`Stop ${index + 1}, ${step.location}`}
                onClick={() => setStop(index)}
              >
                <span>0{index + 1}</span>
                <span>{step.location.split(",")[0]}</span>
              </button>
            ))}
          </div>
          <div className="story" aria-live="polite" aria-atomic="true">
            <Image className="snapshot" src={place.snapshot} width={156} height={196} alt="" />
            <p className="kicker">{place.period}</p>
            <h2 className="display">{place.location.split(",")[0]}</h2>
            <p>{place.description}</p>
            <Link href={`/about/#${place.anchor}`} className="text-link">
              See this stop in my journey <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ) : (
        <div className="scene" id="card-face" key="lake" data-night={scene === 1}>
          <Image
            quality={88}
            key={view.label}
            src={view.src}
            alt={view.alt}
            fill
            sizes="(max-width: 650px) 205vw, (max-width: 1244px) 95vw, 1120px"
            priority={scene === 0}
            loading={scene === 1 ? "eager" : undefined}
            placeholder="blur"
          />
          <Postmark />
        </div>
      )}
      <div className="caption">
        {back ? (
          <span className="hand">My journey through Nepal</span>
        ) : (
          <>
            <div className="scene-control" role="group" aria-label="Time of day">
              {scenes.map(({ label, icon: Icon }, index) => (
                <button
                  key={label}
                  title={label}
                  aria-label={label}
                  aria-pressed={scene === index}
                  onClick={() => setScene(index)}
                >
                  <Icon size={20} aria-hidden="true" />
                </button>
              ))}
            </div>
            <span className="hand" aria-live="polite">
              {view.label} on Phewa Lake
            </span>
          </>
        )}
        <button
          className="pill flip"
          aria-controls="card-face"
          onClick={(event) => {
            setBack(!back);
            if (!back && event.detail === 0) {
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLButtonElement>(".route button[aria-pressed=true]")
                  ?.focus(),
              );
            }
          }}
        >
          <RotateCw size={17} />
          {back ? "See the lake" : "Flip for my story"}
        </button>
      </div>
    </section>
  );
}
