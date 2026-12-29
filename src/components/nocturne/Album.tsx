"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const photos = [
  ["childhood/doorway", "At the doorway"],
  ["childhood/lights", "Under the lights"],
  ["childhood/sunglasses", "Sunglasses"],
  ["journey/group", "With friends"],
  ["journey/pair", "Two friends"],
  ["journey/rooftop", "On the rooftop"],
  ["journey/river", "By the river"],
  ["journey/pool", "Poolside"],
];
export default function Album() {
  const [index, select] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  function step(n: number) {
    select((current) => (current + n + photos.length) % photos.length);
  }
  const [src, caption] = photos[index];
  return (
    <section className="album">
      <small>Childhood & friends</small>
      <h2>Photo roll</h2>
      <div className="thumbs">
        {photos.map(([url, label], i) => (
          <button
            key={url}
            aria-label={"Enlarge photo: " + label}
            onClick={() => {
              select(i);
              modal.current?.showModal();
            }}
          >
            <Image
              src={"/" + url + ".webp"}
              width={230}
              height={175}
              alt={label}
              unoptimized
            />
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        <div className="line">
          <small aria-live="polite">
            {index + 1} / {photos.length} · {caption}
          </small>
          <button
            aria-label="Close photo"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <Image
          src={"/" + src + ".webp"}
          width={1000}
          height={780}
          alt={caption}
          unoptimized
        />
        <div className="line">
          <button onClick={() => step(-1)}>
            <ChevronLeft /> Previous
          </button>
          <button onClick={() => step(1)}>
            Next <ChevronRight />
          </button>
        </div>
      </dialog>
    </section>
  );
}
