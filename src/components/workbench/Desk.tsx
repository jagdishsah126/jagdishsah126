"use client";

import { useEffect, useState } from "react";
import { ArrowRight, MousePointerClick, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const objects = [
  { name: "Monitor", title: "NEPSE broker flow", url: "/nepse/", x: 69, y: 33 },
  { name: "Books", title: "My journey", url: "/about/", x: 27, y: 49 },
  {
    name: "Keyboard",
    title: "Project library",
    url: "/projects/",
    x: 52,
    y: 65,
  },
  { name: "Coffee", title: "Get in touch", url: "/contact/", x: 17, y: 71 },
  { name: "Notebook", title: "Read my writing", url: "/topics/", x: 38, y: 80 },
];

export function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Asia/Kathmandu",
    });
    const tick = () => setTime(clock.format(Date.now()));
    tick();
    const timer = setInterval(tick, 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <small className="location">
      <i />
      Pokhara, Nepal <span>/</span> {time} NPT
    </small>
  );
}

export default function Desk() {
  const [active, select] = useState<number | null>(null);
  const item = active === null ? null : objects[active];
  return (
    <figure
      className="desk"
      onKeyDown={(e) => {
        if (e.key === "Escape") select(null);
      }}
    >
      <div className="model">
        <Image
          priority
          unoptimized
          width={1150}
          height={1150}
          src="/workbench.webp"
          alt="A miniature wooden desk with a chart on a vintage computer, an orange lamp and the Nepali flag"
        />
        {objects.map(({ x, y, name, title }, i) => (
          <button
            key={name}
            type="button"
            aria-label={name + " · " + title}
            aria-controls="desk-caption"
            aria-pressed={active === i}
            className="pin"
            style={{ left: x + "%", top: y + "%" }}
            onClick={() => select(active === i ? null : i)}
          >
            <Plus size={18} strokeWidth={2.5} />
            <span aria-hidden="true">{title}</span>
          </button>
        ))}
      </div>
      <figcaption id="desk-caption" aria-live="polite">
        {item ? (
          <Link href={item.url}>
            {item.name} / {item.title} <ArrowRight size={16} />
          </Link>
        ) : (
          <small>
            <MousePointerClick size={16} /> Select a + to explore my desk
          </small>
        )}
      </figcaption>
    </figure>
  );
}
