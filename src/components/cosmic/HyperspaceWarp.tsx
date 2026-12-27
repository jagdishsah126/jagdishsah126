"use client";

import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HyperspaceWarpProps {
  isWarping: boolean;
  label?: string;
  isInitialEntrance?: boolean;
}

interface WarpStar {
  x: number;
  y: number;
  z: number;
  pz: number;
}

const WARP_COLORS = ["#38bdf8", "#c084fc", "#fef08a"];

export default function HyperspaceWarp({
  isWarping,
  label,
  isInitialEntrance = false,
}: HyperspaceWarpProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isWarping) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;
    let lastFrame = performance.now();

    const numStars = isInitialEntrance ? 550 : 400;
    const stars: WarpStar[] = [];
    const baseSpeed = isInitialEntrance ? 32 : 25;

    const setupCanvas = () => {
      width = Math.max(1, canvas.clientWidth || window.innerWidth * 0.84);
      height = Math.max(1, canvas.clientHeight || width);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.lineCap = "round";
    };

    setupCanvas();

    const seedStar = (star?: WarpStar): WarpStar => {
      const spread = Math.max(width, height);
      return {
        x: (Math.random() - 0.5) * spread * 2,
        y: (Math.random() - 0.5) * spread * 2,
        z: star ? spread : Math.random() * spread,
        pz: star ? spread : Math.random() * spread,
      };
    };

    for (let i = 0; i < numStars; i++) {
      stars.push(seedStar());
    }

    const render = (now: number) => {
      const delta = Math.min(3, Math.max(0.25, (now - lastFrame) / 16.667));
      lastFrame = now;

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) / 2;
      const speed = baseSpeed * delta;

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(0, radius - 1), 0, Math.PI * 2);
      ctx.clip();

      // Deep-space floor plus a soft translucent trail for the warp streaks.
      ctx.fillStyle = isInitialEntrance
        ? "rgba(2, 4, 10, 0.34)"
        : "rgba(3, 5, 12, 0.3)";
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < numStars; i++) {
        const star = stars[i];
        star.z -= speed;

        if (star.z <= 0.5) {
          const fresh = seedStar();
          star.x = fresh.x;
          star.y = fresh.y;
          star.z = fresh.z;
          star.pz = fresh.pz;
        }

        const k = 250 / Math.max(star.z, 0.5);
        const px = star.x * k + cx;
        const py = star.y * k + cy;

        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          const pk = 250 / Math.max(star.pz, 0.5);
          const ppx = star.x * pk + cx;
          const ppy = star.y * pk + cy;

          const closeness = 1 - Math.min(1, star.z / Math.max(width, height));
          const lineWidth = Math.max(0.6, Math.min(3.4, closeness * 4));

          ctx.beginPath();
          ctx.moveTo(ppx, ppy);
          ctx.lineTo(px, py);

          // Additive blending gives the streaks a luminous, hyperspace glow.
          ctx.globalCompositeOperation = "lighter";
          ctx.strokeStyle = WARP_COLORS[i % WARP_COLORS.length];

          // Soft halo around the brighter near-field streaks.
          if (closeness > 0.55) {
            ctx.globalAlpha = 0.18;
            ctx.lineWidth = lineWidth * 3.2;
            ctx.stroke();
          }

          ctx.globalAlpha = Math.min(0.95, 0.3 + closeness * 0.85);
          ctx.lineWidth = lineWidth;
          ctx.stroke();

          star.pz = star.z;
        }
      }

      // Warm central core at the far end of the tunnel.
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 1;
      const core = ctx.createRadialGradient(
        cx,
        cy,
        0,
        cx,
        cy,
        Math.max(1, radius * 0.55)
      );
      core.addColorStop(0, "rgba(186, 230, 253, 0.28)");
      core.addColorStop(0.28, "rgba(56, 189, 248, 0.14)");
      core.addColorStop(0.62, "rgba(139, 92, 246, 0.07)");
      core.addColorStop(1, "rgba(2, 4, 10, 0)");
      ctx.fillStyle = core;
      ctx.fillRect(0, 0, width, height);

      ctx.restore();
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";

      animId = requestAnimationFrame(render);
    };

    const handleResize = () => {
      setupCanvas();
      stars.forEach((_, i) => {
        stars[i] = seedStar();
      });
    };

    animId = requestAnimationFrame(render);
    window.addEventListener("resize", handleResize);

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;
    resizeObserver?.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, [isWarping, isInitialEntrance]);

  return (
    <AnimatePresence>
      {isWarping && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: isInitialEntrance ? 0.45 : 0.25, ease: "easeInOut" }}
          className="hyperspace-warp fixed inset-0 pointer-events-none z-[60] flex items-center justify-center overflow-hidden"
        >
          {/* Soft radial vignette keeps the transition circular with no rectangular edges. */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: isInitialEntrance
                ? "radial-gradient(circle at center, rgba(2,4,10,0.96) 0%, rgba(2,4,10,0.86) 45%, rgba(2,4,10,0.42) 76%, rgba(2,4,10,0) 100%)"
                : "radial-gradient(circle at center, rgba(2,4,10,0.88) 0%, rgba(2,4,10,0.65) 48%, rgba(2,4,10,0.2) 80%, rgba(2,4,10,0) 100%)",
            }}
          />

          {/* Circular warp portal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.84 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.12 }}
            transition={{ duration: isInitialEntrance ? 0.45 : 0.25, ease: "easeOut" }}
            className="relative z-10 aspect-square w-[min(84vmin,720px)]"
          >
            {/* Ambient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full blur-3xl opacity-80"
              style={{
                background:
                  "radial-gradient(circle, rgba(56,189,248,0.35) 0%, rgba(139,92,246,0.22) 45%, transparent 72%)",
              }}
            />

            {/* Slow counter-rotating orbital rings */}
            <motion.div
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-3 rounded-full border border-dashed border-cyan-400/35"
            />
            <motion.div
              aria-hidden="true"
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-6 rounded-full border border-violet-400/20"
            >
              <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_#38bdf8]" />
              <span className="absolute bottom-0 left-1/2 h-1 w-1 -translate-x-1/2 translate-y-1/2 rounded-full bg-violet-300 shadow-[0_0_10px_#c084fc]" />
            </motion.div>

            {/* Clipped tunnel viewport */}
            <div className="absolute inset-0 overflow-hidden rounded-full border border-cyan-300/60 bg-[#02040a] shadow-[0_0_55px_rgba(56,189,248,0.45),0_0_130px_rgba(139,92,246,0.28),inset_0_0_70px_rgba(56,189,248,0.16)]">
              <canvas
                ref={canvasRef}
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              />

              {/* Inner lens glow and edge shading */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(125,211,252,0.12) 0%, rgba(2,4,10,0) 42%, rgba(2,4,10,0.28) 78%, rgba(2,4,10,0.72) 100%)",
                }}
              />

              {/* Central warp pulse ring */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <motion.div
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: isInitialEntrance ? 3.2 : 2.4, opacity: 0 }}
                  transition={{ duration: isInitialEntrance ? 1.8 : 0.5, ease: "easeOut" }}
                  className="h-36 w-36 rounded-full border-2 border-cyan-300 shadow-[0_0_45px_rgba(56,189,248,0.8)]"
                />
              </div>
            </div>
          </motion.div>

          {/* Entrance HUD Text Label */}
          {label && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 1.05 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute bottom-6 sm:bottom-10 z-20 flex flex-col items-center gap-2 pointer-events-none"
            >
              <div className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/80 border border-cyan-400/50 backdrop-blur-md shadow-[0_0_25px_rgba(56,189,248,0.45)]">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs sm:text-sm font-mono font-bold tracking-widest text-cyan-200 uppercase">
                  {label}
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
