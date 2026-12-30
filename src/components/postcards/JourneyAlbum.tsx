"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import sunglasses from "../../../public/childhood/sunglasses.webp";
import doorway from "../../../public/childhood/doorway.webp";
import lights from "../../../public/childhood/lights.webp";
import group from "../../../public/journey/group.webp";
import pair from "../../../public/journey/pair.webp";
import pool from "../../../public/journey/pool.webp";
import river from "../../../public/journey/river.webp";
import rooftop from "../../../public/journey/rooftop.webp";

const albums = {
  childhood: {
    title: "Growing up",
    photos: [
      { src: sunglasses, alt: "Jagdish smiling in red and blue sunglasses as a child" },
      { src: doorway, alt: "Jagdish in a black T-shirt standing in a brick doorway" },
      { src: lights, alt: "A younger Jagdish taking a selfie beside colourful lights" },
    ],
  },
  friends: {
    title: "With friends",
    photos: [
      { src: group, alt: "Seven friends in blue and green shirts on a rooftop" },
      { src: pair, alt: "Two friends in blue shirts with green hills behind them" },
    ],
  },
  outings: {
    title: "Out and about",
    photos: [
      { src: river, alt: "Jagdish beside a misty river with a red tika on his forehead" },
      { src: pool, alt: "Jagdish in a suit beside a pool at night" },
      { src: rooftop, alt: "Jagdish in a dark jacket in the afternoon light" },
    ],
  },
};

export default function JourneyAlbum({ album }: { album: keyof typeof albums }) {
  const { title, photos } = albums[album];
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<number[] | null>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function move(by: number) {
    setIndex((current) => (current + by + photos.length) % photos.length);
  }

  return (
    <figure className="journey-album" id={album}>
      <figcaption className="hand">
        {title}
        <svg width="78" height="36" viewBox="0 0 78 36" fill="none" aria-hidden="true">
          <path
            d="M3 4Q20 42 73 13M56 10L74 12L65 27"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </figcaption>
      <div className="journey-prints">
        {photos.map(({ src, alt }, i) => (
          <button
            key={src.src}
            aria-label={`Enlarge photo ${i + 1} — ${alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(i);
              dialog.current?.showModal();
            }}
          >
            <Image src={src} alt={alt} unoptimized />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="photo-viewer"
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}
      >
        <div>
          <header>
            <span className="hand">{title}</span>
            <button aria-label="Close photo" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" />
            </button>
          </header>
          <Image
            onTouchStart={({ touches }) => {
              touch.current =
                touches.length === 1 ? [touches[0].clientX, touches[0].clientY] : null;
            }}
            onTouchEnd={({ changedTouches }) => {
              if (!touch.current) return;
              const [x, y] = touch.current;
              touch.current = null;
              const dx = changedTouches[0].clientX - x;
              const dy = changedTouches[0].clientY - y;
              if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) move(dx < 0 ? 1 : -1);
            }}
            onTouchCancel={() => {
              touch.current = null;
            }}
            src={photo.src}
            data-wide={photo.src.width > photo.src.height}
            alt={photo.alt}
            unoptimized
          />
          <footer>
            <button aria-label="Previous photo" onClick={() => move(-1)}>
              <ArrowLeft aria-hidden="true" />
            </button>
            <span className="kicker" aria-live="polite" aria-atomic="true">
              {index + 1} / {photos.length}
              <span className="sr-only"> — {photo.alt}</span>
            </span>
            <button aria-label="Next photo" onClick={() => move(1)}>
              <ArrowRight aria-hidden="true" />
            </button>
          </footer>
        </div>
      </dialog>
    </figure>
  );
}
