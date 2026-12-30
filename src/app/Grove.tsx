"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Moon, Sun, Volume2, VolumeX } from "lucide-react";
import portrait from "../../public/jagdish.webp";
import morning from "../../public/grove.webp";
import evening from "../../public/moonlit.webp";

export default function Grove() {
  const [night, setNight] = useState(false);
  const [heard, setHeard] = useState(false);
  const [error, setError] = useState(false);
  const player = useRef<HTMLAudioElement>(null);

  async function toggleSound() {
    const audio = player.current;
    if (!audio) return;
    if (!audio.paused) return audio.pause();
    setError(false);
    try {
      await audio.play();
    } catch {
      setError(true);
    }
  }

  return (
    <section className="grove" aria-label="Forest introduction" data-night={night}>
      <div className="landscape">
        <Image
          src={morning}
          alt="A forest trail through flowering rhododendrons to a mountain cabin"
          aria-hidden={night}
          fill
          priority
          unoptimized
        />
        {night && (
          <Image
            src={evening}
            alt="Moonlight over a woodland stream and blue poppies"
            fill
            loading="eager"
            unoptimized
          />
        )}
      </div>
      <div aria-hidden="true" className="fireflies">
        {Array.from({ length: 24 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 99) + "%",
              top: ((i * 71) % 95) + "%",
              animationDelay: -(i * 1.31) + "s",
              animationDuration: 6 + (i % 7) + "s",
            }}
          />
        ))}
      </div>
      <div className="clearing sheet">
        <div className="greeting">
          <p className="hand">Namaste, I’m</p>
          <h1 className="display">
            Jagdish <em>Sah</em>
          </h1>
          <p className="bio">
            I study computer engineering in Pokhara, Nepal. I build tools for Nepal’s stock market,
            apps for hostel life, and the occasional interactive poem.
          </p>
          <div className="trails">
            <a className="pill" href="#selected">
              Explore my work <ArrowDown size={18} />
            </a>
            <Link className="cv-shortcut" href="/cv/">View CV <ArrowUpRight size={16} /></Link>
            <Link href="/about/" aria-label="My story — About Jagdish Sah">
              <span>
                <Image src={portrait} alt="" sizes="100px" />
              </span>{" "}
              My story <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="grove-controls">
          <audio
            ref={player}
            src="/forest.mp3"
            loop
            preload="none"
            onPlaying={() => setHeard(true)}
            onPause={() => setHeard(false)}
          />
          <button className="listen" aria-pressed={heard} onClick={toggleSound}>
            {heard ? <Volume2 size={19} /> : <VolumeX size={19} />}
            {error ? "Retry sound" : "Forest sounds"}
          </button>
          <div role="group" aria-label="Forest light" className="light">
            <button
              aria-label="Morning"
              title="Morning"
              aria-pressed={!night}
              onClick={() => setNight(false)}
            >
              <Sun size={19} />
            </button>
            <button
              aria-label="Moonlight"
              title="Moonlight"
              aria-pressed={night}
              onClick={() => setNight(true)}
            >
              <Moon size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
