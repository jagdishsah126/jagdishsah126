"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useRef, useState } from "react";
import sunglasses from "../../../public/childhood/sunglasses.webp";
import doorway from "../../../public/childhood/doorway.webp";
import lights from "../../../public/childhood/lights.webp";

const photos = [
  { src: sunglasses, alt: "Jagdish smiling in red and blue sunglasses as a child" },
  { src: doorway, alt: "Jagdish in a black T-shirt standing in a brick doorway" },
  { src: lights, alt: "A younger Jagdish taking a selfie beside colourful lights" },
];

export default function ChildhoodAlbum() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function move(by: number) {
    setIndex((current) => (current + by + photos.length) % photos.length);
  }

  return (
    <figure className="childhood-album" id="childhood">
      <figcaption className="hand">
        Growing up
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
      <div className="childhood-prints">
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
        aria-label="Growing up"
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
            <span className="hand">Growing up</span>
            <button aria-label="Close photo" onClick={() => dialog.current?.close()}>
              <X aria-hidden="true" />
            </button>
          </header>
          <Image src={photo.src} alt={photo.alt} unoptimized />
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
