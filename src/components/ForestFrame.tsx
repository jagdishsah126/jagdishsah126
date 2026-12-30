"use client";

import type { ReactNode } from "react";

export default function ForestFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`forest-frame ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const frame = event.currentTarget;
        const bounds = frame.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        frame.style.setProperty("--rx", -y * 7 + "deg");
        frame.style.setProperty("--ry", x * 9 + "deg");
        frame.style.setProperty("--pan", -x * 3 + "%");
      }}
      onPointerLeave={({ currentTarget }) => {
        for (const key of ["--rx", "--ry", "--pan"]) currentTarget.style.removeProperty(key);
      }}
    >
      {children}
    </div>
  );
}
