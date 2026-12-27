"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  ProjectPlanet,
  ProjectMoon,
  ProjectComet,
  ProjectBody,
  isProjectPlanet,
  isProjectMoon,
  isProjectComet,
} from "../../types";
import { PORTFOLIO_DATA } from "../../data/portfolioData";
import { playPlanetHoverSound, playClickSound } from "../../utils/audio";
import {
  Sparkles,
  ExternalLink,
  Github,
  Pause,
  Play,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Layers,
  X,
  Maximize2,
  Minimize2,
} from "lucide-react";

interface CosmicCanvasProps {
  onSelectProject: (project: ProjectBody) => void;
  isAlwaysFullscreen?: boolean;
}

// 3D Background Celestial Interfaces (Zara Cosmic Engine)
interface VolumetricStar {
  x: number;
  y: number;
  z: number;
  baseSize: number;
  color: string;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
}

interface CosmicDust {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  alpha: number;
  pulsePhase: number;
}

interface BackgroundPlanet {
  name: string;
  baseX: number;
  baseY: number;
  baseZ: number;
  radius: number;
  color: string;
  glowColor: string;
  hasRing?: boolean;
  ringColor?: string;
  driftSpeed: number;
  angle: number;
}

interface CosmicComet {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  trail: { x: number; y: number; z: number }[];
  color: string;
  glowColor: string;
  size: number;
  active: boolean;
  spawnTimer: number;
}

interface CosmicHeart {
  baseX: number;
  baseY: number;
  baseZ: number;
  emoji: string;
  phase: number;
  speed: number;
}

interface ProjectedPoint {
  px: number;
  py: number;
  pz: number;
  scale: number;
  perspective: number;
}

interface PlanetFrame {
  world: { x: number; y: number; z: number };
  proj: ProjectedPoint;
}

interface ProjectedBody {
  type: "planet" | "moon" | "comet" | "sun";
  planet?: ProjectPlanet;
  moon?: ProjectMoon;
  comet?: ProjectComet;
  world?: { x: number; y: number; z: number };
  x: number;
  y: number;
  z: number;
  size: number;
  scale: number;
  alpha: number;
}

const SYSTEM_OUTER_RADIUS = Math.max(
  450,
  ...PORTFOLIO_DATA.planets.map((planet) => planet.orbitRadius),
  ...PORTFOLIO_DATA.comets.map((comet) => comet.orbitRadius)
);

function getBaseScale(width: number, height: number, isFullscreen: boolean): number {
  const baseMaxRadius = SYSTEM_OUTER_RADIUS + 30;
  const availableRadius = Math.min(width, height) / 2 - 24;
  const maxScaleLimit = isFullscreen ? 1.25 : 1.05;
  return Math.max(0.25, Math.min(maxScaleLimit, availableRadius / baseMaxRadius));
}

function getMoonOffset(moon: ProjectMoon, angle: number) {
  const radius = moon.orbitRadius;
  const localX = radius * Math.cos(angle);
  const localZ = radius * Math.sin(angle);
  const cosInc = Math.cos(moon.orbitInclination);
  const sinInc = Math.sin(moon.orbitInclination);
  return {
    x: localX,
    y: localZ * sinInc,
    z: localZ * cosInc,
  };
}

function getCometKeplerParams(comet: ProjectComet) {
  return {
    eccentricity: comet.orbitEccentricity,
    inclination: comet.orbitInclination,
    node: comet.orbitNode,
  };
}

export default function CosmicCanvas({
  onSelectProject,
  isAlwaysFullscreen = false,
}: CosmicCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const medallionWrapperRef = useRef<HTMLDivElement | null>(null);
  const ring1Ref = useRef<HTMLDivElement | null>(null);
  const ring2Ref = useRef<HTMLDivElement | null>(null);
  // 2.5D Identity Core dynamic specular and rim lighting refs
  const frontGlintRef = useRef<HTMLDivElement | null>(null);
  const backGlintRef = useRef<HTMLDivElement | null>(null);
  const coreMouseDownPosRef = useRef<{ x: number; y: number } | null>(null);

  // 3D Orbit Camera UI State (camera angles/zoom live in refs at 60fps)
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [hoveredBody, setHoveredBody] = useState<ProjectBody | null>(null);
  const [pinnedBody, setPinnedBody] = useState<ProjectBody | null>(null);
  const [isFacingBackState, setIsFacingBackState] = useState<boolean>(false);
  // Tracks whether any planet is in front of the central sun (medallion should go behind)
  const [medallionBehind, setMedallionBehind] = useState<boolean>(false);
  // Fullscreen / Planetarium mode state
  const [isFullscreen, setIsFullscreen] = useState<boolean>(isAlwaysFullscreen);
  const isFullscreenRef = useRef<boolean>(isAlwaysFullscreen);
  isFullscreenRef.current = isFullscreen;

  // Mutable refs for 60fps animations with smooth inertia damping (Project-Zara style)
  const rotXRef = useRef<number>(0.95);
  const rotYRef = useRef<number>(0.25);
  const targetRotXRef = useRef<number>(0.95);
  const targetRotYRef = useRef<number>(0.25);
  const zoomRef = useRef<number>(1.0);
  const targetZoomRef = useRef<number>(1.0);

  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const hoveredRef = useRef<string | null>(null);
  const pinnedBodyRef = useRef<ProjectBody | null>(null);
  const isFacingBackRef = useRef<boolean>(false);
  const isPausedRef = useRef<boolean>(false);
  const isOverTooltipRef = useRef<boolean>(false);
  // Throttle depth-check state updates — only set state every N frames
  const depthCheckCounterRef = useRef<number>(0);
  const medallionBehindRef = useRef<boolean>(false);

  // 3D Background Celestial Elements
  const starsRef = useRef<VolumetricStar[]>([]);
  const dustRef = useRef<CosmicDust[]>([]);
  const bgPlanetsRef = useRef<BackgroundPlanet[]>([]);
  const cometsRef = useRef<CosmicComet[]>([]);
  const heartsRef = useRef<CosmicHeart[]>([]);

  // Initial angles of all planets spaced around the ellipse
  const anglesRef = useRef<number[]>(
    PORTFOLIO_DATA.planets.map((_, i) => (i * (Math.PI * 2)) / PORTFOLIO_DATA.planets.length)
  );
  const moonAnglesRef = useRef<number[]>(
    PORTFOLIO_DATA.moons.map(
      (_, i) => (i * (Math.PI * 2)) / Math.max(1, PORTFOLIO_DATA.moons.length) + 0.65
    )
  );
  const cometAnglesRef = useRef<number[]>(
    PORTFOLIO_DATA.comets.map(
      (_, i) => (i * (Math.PI * 2)) / Math.max(1, PORTFOLIO_DATA.comets.length) + 0.9
    )
  );

  // Distinct 3D Keplerian Elliptical Orbital Parameters for the planets
  const keplerParamsRef = useRef<
    { eccentricity: number; inclination: number; node: number }[]
  >([
    { eccentricity: 0.24, inclination: 0.24, node: 0.5 },  // Mercury / Floorsheet Archive
    { eccentricity: 0.15, inclination: -0.18, node: 1.3 }, // Venus / Canteen
    { eccentricity: 0.17, inclination: 0.08, node: 2.2 },  // Earth / Project-Zara
    { eccentricity: 0.27, inclination: -0.28, node: 3.1 }, // Mars / Insta Analyzer
    { eccentricity: 0.18, inclination: 0.32, node: 4.0 },  // Jupiter / Nepse Data
    { eccentricity: 0.22, inclination: -0.25, node: 4.8 }, // Saturn / Nepse Diary
    { eccentricity: 0.21, inclination: 0.35, node: 5.6 },  // Uranus / Mobile Store
    { eccentricity: 0.25, inclination: -0.32, node: 0.2 }, // Neptune / Ask Her
    { eccentricity: 0.23, inclination: 0.29, node: 0.9 },  // Planet IX / Linux Data Monitor
    { eccentricity: 0.19, inclination: -0.3, node: 3.8 },  // Planet X / Vedetta
    { eccentricity: 0.24, inclination: 0.22, node: 5.2 },  // Planet XI / NEPSE SMC Dashboard
  ]);

  const getPlanetKeplerParams = useCallback((index: number) => {
    const explicit = keplerParamsRef.current[index];
    if (explicit) return explicit;
    const seed = index + 1;
    return {
      eccentricity: 0.19 + (seed % 3) * 0.015,
      inclination: (seed % 2 === 0 ? 1 : -1) * (0.2 + (seed % 4) * 0.03),
      node: (seed * 1.17) % (Math.PI * 2),
    };
  }, []);

  // Compute 3D coordinate on an inclined Keplerian ellipse (Sun at one focus)
  const getKeplerPoint = useCallback(
    (
      radius: number,
      theta: number,
      params: { eccentricity: number; inclination: number; node: number }
    ) => {
      const e = params.eccentricity;
      const a = radius;
      const b = a * Math.sqrt(Math.max(0.1, 1 - e * e));
      const c = a * e; // Focal distance: Sun is at (0, 0, 0)

      // Point in planet's orbital plane
      const xLoc = a * Math.cos(theta) - c;
      const zLoc = b * Math.sin(theta);

      // Rotate in 3D by inclination (tilt) and node (orbital orientation)
      const cosInc = Math.cos(params.inclination);
      const sinInc = Math.sin(params.inclination);
      const cosNode = Math.cos(params.node);
      const sinNode = Math.sin(params.node);

      const xOrb = xLoc * cosNode - zLoc * sinNode * cosInc;
      const yOrb = zLoc * sinInc;
      const zOrb = xLoc * sinNode + zLoc * cosNode * cosInc;

      return { x: xOrb, y: yOrb, z: zOrb };
    },
    []
  );

  // 3D Point Rotation & Perspective Projection
  const project3D = useCallback(
    (x: number, y: number, z: number, cx: number, cy: number, baseScale: number) => {
      const rx = rotXRef.current;
      const ry = rotYRef.current;
      const zoom = zoomRef.current;

      // 1. Rotate around Y axis (Yaw)
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const y1 = y;

      // 2. Rotate around X axis (Pitch)
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;
      const x2 = x1;

      // 3. Perspective Projection
      const cameraDistance = 900;
      const depth = (cameraDistance / zoom) - z2;
      if (depth <= 20) return null; // Behind camera clipping

      const perspective = Math.max(0.15, cameraDistance / depth);
      const finalScale = perspective * zoom * baseScale;
      const px = cx + x2 * finalScale;
      const py = cy + y2 * finalScale;

      return {
        px,
        py,
        pz: z2,
        scale: finalScale,
        perspective,
      };
    },
    []
  );

  // Initialize 3D Volumetric Background Bodies (Stars, Dust, Comets, Planets, Hearts)
  useEffect(() => {
    // 1. Volumetric Stars (550 stars across spherical 3D space, Project-Zara palette)
    const starColors = [
      "#ffffff", "#e0e7ff", "#c7d2fe",
      "#38bdf8", "#818cf8", "#c084fc",
      "#f43f5e", "#fbbf24", "#10b981",
    ];
    const newStars: VolumetricStar[] = [];
    const maxRadius = 1400;

    for (let i = 0; i < 550; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      const r = Math.cbrt(Math.random()) * maxRadius + 180;

      newStars.push({
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        baseSize: Math.random() * 1.8 + 0.6,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        alpha: Math.random() * 0.75 + 0.25,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    }
    starsRef.current = newStars;

    // 2. Cosmic Dust Micro-Dots (250 shimmering particles around the orbital disc)
    const dustColors = ["#38bdf8", "#c084fc", "#fbbf24", "#f43f5e", "#34d399"];
    const newDust: CosmicDust[] = [];
    for (let i = 0; i < 250; i++) {
      const r = Math.random() * 950 + 200;
      const theta = Math.random() * Math.PI * 2;
      const ySpread = (Math.random() - 0.5) * 450;
      newDust.push({
        x: r * Math.cos(theta),
        y: ySpread,
        z: r * Math.sin(theta),
        size: Math.random() * 1.3 + 0.4,
        color: dustColors[Math.floor(Math.random() * dustColors.length)],
        alpha: Math.random() * 0.55 + 0.15,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }
    dustRef.current = newDust;

    // 3. Distant Background Planets (4 subtle celestial bodies in deep 3D space)
    bgPlanetsRef.current = [
      {
        name: "Zara Prime",
        baseX: -640,
        baseY: -220,
        baseZ: -520,
        radius: 26,
        color: "#c084fc",
        glowColor: "rgba(192, 132, 252, 0.45)",
        hasRing: true,
        ringColor: "rgba(236, 72, 153, 0.5)",
        driftSpeed: 0.14,
        angle: 0.5,
      },
      {
        name: "Celestia",
        baseX: 580,
        baseY: 280,
        baseZ: -440,
        radius: 20,
        color: "#38bdf8",
        glowColor: "rgba(56, 189, 248, 0.4)",
        hasRing: false,
        driftSpeed: -0.12,
        angle: 2.2,
      },
      {
        name: "Ember Core",
        baseX: 640,
        baseY: -260,
        baseZ: -580,
        radius: 17,
        color: "#fbbf24",
        glowColor: "rgba(251, 191, 36, 0.4)",
        hasRing: false,
        driftSpeed: 0.18,
        angle: 4.1,
      },
      {
        name: "Verdant Pearl",
        baseX: -500,
        baseY: 340,
        baseZ: -460,
        radius: 14,
        color: "#10b981",
        glowColor: "rgba(16, 185, 129, 0.35)",
        hasRing: true,
        ringColor: "rgba(52, 211, 153, 0.4)",
        driftSpeed: -0.2,
        angle: 5.4,
      },
    ];

    // 4. 3D Comets / Shooting Stars (3 dynamic celestial comets with 3D trajectories)
    const cometColors = ["#38bdf8", "#fbbf24", "#f43f5e", "#e0e7ff"];
    const newComets: CosmicComet[] = [];
    for (let i = 0; i < 3; i++) {
      newComets.push({
        x: -900 + Math.random() * 1800,
        y: -750 - Math.random() * 300,
        z: (Math.random() - 0.5) * 1000,
        vx: (Math.random() * 10 + 12) * (Math.random() > 0.5 ? 1 : -1),
        vy: Math.random() * 12 + 14,
        vz: (Math.random() - 0.5) * 8,
        trail: [],
        color: cometColors[i % cometColors.length],
        glowColor: cometColors[i % cometColors.length],
        size: Math.random() * 2.2 + 2.0,
        active: i === 0, // First active immediately, others delayed
        spawnTimer: i * 140,
      });
    }
    cometsRef.current = newComets;

    // 5. Small 3D Floating Heart Emojis (💖, ✨, 💕, 🤍, 🌸)
    const heartEmojis = ["💖", "✨", "💕", "🤍", "🌸", "💖", "✨", "💕"];
    const newHearts: CosmicHeart[] = [];
    for (let i = 0; i < 24; i++) {
      newHearts.push({
        baseX: (Math.random() - 0.5) * 1100,
        baseY: (Math.random() - 0.5) * 850,
        baseZ: (Math.random() - 0.5) * 900,
        emoji: heartEmojis[i % heartEmojis.length],
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.0015 + 0.0008,
      });
    }
    heartsRef.current = newHearts;
  }, []);

  // Zoom helpers
  const handleZoomIn = () => {
    playClickSound();
    targetZoomRef.current = Math.min(2.5, targetZoomRef.current + 0.25);
  };

  const handleZoomOut = () => {
    playClickSound();
    targetZoomRef.current = Math.max(0.45, targetZoomRef.current - 0.25);
  };

  const handleResetView = () => {
    playClickSound();
    targetRotXRef.current = 0.95;
    targetRotYRef.current = 0.25;
    targetZoomRef.current = 1.0;
    anglesRef.current = PORTFOLIO_DATA.planets.map(
      (_, i) => (i * (Math.PI * 2)) / PORTFOLIO_DATA.planets.length
    );
    moonAnglesRef.current = PORTFOLIO_DATA.moons.map(
      (_, i) => (i * (Math.PI * 2)) / Math.max(1, PORTFOLIO_DATA.moons.length) + 0.65
    );
    cometAnglesRef.current = PORTFOLIO_DATA.comets.map(
      (_, i) => (i * (Math.PI * 2)) / Math.max(1, PORTFOLIO_DATA.comets.length) + 0.9
    );
    hoveredRef.current = null;
    pinnedBodyRef.current = null;
    setHoveredBody(null);
    setPinnedBody(null);
  };

  const updatePinnedBody = (body: ProjectBody | null) => {
    pinnedBodyRef.current = body;
    setPinnedBody(body);
  };

  const closeInspection = () => {
    setHoveredBodyById(null);
    updatePinnedBody(null);
  };

  // Honour reduced-motion preferences by starting paused (the user can resume).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      isPausedRef.current = true;
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  const toggleFullscreen = () => {
    playClickSound();
    setIsFullscreen((prev) => !prev);
  };

  // Keyboard Escape listener & body scroll lock for Fullscreen mode
  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isFullscreen]);

  // Trigger resize event when toggling fullscreen so canvas recalculates immediately
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
    }, 60);
    return () => clearTimeout(timer);
  }, [isFullscreen]);

  // Main Canvas Render Loop (60fps with pure 3D volumetric depth)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let viewWidth = 0;
    let viewHeight = 0;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      viewWidth = rect.width;
      viewHeight = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const render = () => {
      const time = performance.now();
      const width = viewWidth;
      const height = viewHeight;
      const cx = width / 2;
      const cy = height / 2;

      // 1. Smooth Camera Inertia Damping & Gentle Passive Orbital Drift
      rotXRef.current += (targetRotXRef.current - rotXRef.current) * 0.1;
      rotYRef.current += (targetRotYRef.current - rotYRef.current) * 0.1;
      zoomRef.current += (targetZoomRef.current - zoomRef.current) * 0.1;

      if (!isDraggingRef.current && !isPausedRef.current) {
        targetRotYRef.current += 0.0006;
      }

      // Synchronize central medallion rotation & 2.5D optical parallax in real-time
      if (medallionWrapperRef.current) {
        const yawDeg = (rotYRef.current * 180) / Math.PI;
        const pitchDeg = (rotXRef.current * 180) / Math.PI - 55;
        medallionWrapperRef.current.style.transform = `rotateX(${pitchDeg * 0.4}deg) rotateY(${yawDeg}deg)`;

        if (ring1Ref.current) {
          ring1Ref.current.style.transform = `rotateX(${pitchDeg * 0.7}deg) rotateZ(15deg)`;
        }
        if (ring2Ref.current) {
          ring2Ref.current.style.transform = `rotateX(${pitchDeg * 0.7}deg) rotateZ(-25deg)`;
        }

        // 2.5D Optical Glint Parallax — shifts specular lens reflections opposite camera angle
        const glintX = -Math.sin(rotYRef.current) * 12;
        const glintY = -Math.sin(rotXRef.current - 0.95) * 10;
        if (frontGlintRef.current) {
          frontGlintRef.current.style.transform = `translate3d(${glintX}px, ${glintY}px, 18px)`;
        }
        if (backGlintRef.current) {
          backGlintRef.current.style.transform = `translate3d(${-glintX}px, ${glintY}px, 18px)`;
        }

        const isBack = Math.cos(rotYRef.current) < 0;
        if (isBack !== isFacingBackRef.current) {
          isFacingBackRef.current = isBack;
          setIsFacingBackState(isBack);
        }
      }

      ctx.clearRect(0, 0, width, height);

      // Base responsive scale factor derived from the outermost orbit
      const baseScale = getBaseScale(width, height, isFullscreenRef.current);

      // ----------------------------------------------------------------------
      // PASS A: 3D Volumetric Background Stars (Twinkling & 3D Drag Rotation)
      // ----------------------------------------------------------------------
      starsRef.current.forEach((star) => {
        star.twinklePhase += star.twinkleSpeed;
        const proj = project3D(star.x, star.y, star.z, cx, cy, baseScale);
        if (!proj) return;

        const twinkle = 0.65 + 0.35 * Math.sin(star.twinklePhase);
        const starSize = Math.max(0.5, star.baseSize * proj.scale);
        const starAlpha = Math.min(1.0, Math.max(0.12, star.alpha * twinkle * Math.min(1.4, proj.scale * 1.5)));

        ctx.save();
        ctx.beginPath();
        ctx.arc(proj.px, proj.py, starSize, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = starAlpha;
        ctx.shadowBlur = starSize > 1.2 ? starSize * 3 : 0;
        ctx.shadowColor = star.color;
        ctx.fill();
        ctx.restore();
      });

      // ----------------------------------------------------------------------
      // PASS B: 3D Cosmic Dust Micro-Dots (Ambient Shimmer Cloud)
      // ----------------------------------------------------------------------
      dustRef.current.forEach((dot) => {
        dot.pulsePhase += 0.02;
        const proj = project3D(dot.x, dot.y, dot.z, cx, cy, baseScale);
        if (!proj) return;

        const pulse = 0.5 + 0.5 * Math.sin(dot.pulsePhase);
        const dustSize = Math.max(0.4, dot.size * proj.scale);
        const dustAlpha = Math.max(0.1, Math.min(0.8, dot.alpha * pulse * proj.scale));

        ctx.save();
        ctx.beginPath();
        ctx.arc(proj.px, proj.py, dustSize, 0, Math.PI * 2);
        ctx.fillStyle = dot.color;
        ctx.globalAlpha = dustAlpha;
        ctx.fill();
        ctx.restore();
      });

      // ----------------------------------------------------------------------
      // PASS C: 3D Comets / Shooting Stars (Dynamic Luminous Trails & Heads)
      // ----------------------------------------------------------------------
      const cometColors = ["#38bdf8", "#fbbf24", "#f43f5e", "#e0e7ff"];
      cometsRef.current.forEach((comet, idx) => {
        if (!comet.active) {
          comet.spawnTimer -= 1;
          if (comet.spawnTimer <= 0) {
            comet.x = (Math.random() - 0.5) * 1600;
            comet.y = -700 - Math.random() * 300;
            comet.z = (Math.random() - 0.5) * 1100;
            const speed = Math.random() * 12 + 16;
            const angleXY = Math.PI / 4 + (Math.random() - 0.5) * 0.4;
            comet.vx = Math.cos(angleXY) * speed * (Math.random() > 0.5 ? 1 : -1);
            comet.vy = Math.sin(angleXY) * speed;
            comet.vz = (Math.random() - 0.5) * speed * 0.6;
            comet.trail = [];
            comet.size = Math.random() * 2.2 + 2.0;
            comet.color = cometColors[idx % cometColors.length];
            comet.glowColor = comet.color;
            comet.active = true;
          }
          return;
        }

        // Advance comet
        comet.x += comet.vx;
        comet.y += comet.vy;
        comet.z += comet.vz;

        comet.trail.push({ x: comet.x, y: comet.y, z: comet.z });
        if (comet.trail.length > 16) {
          comet.trail.shift();
        }

        // Project and render trail in 3D
        if (comet.trail.length > 1) {
          ctx.save();
          for (let t = 0; t < comet.trail.length - 1; t++) {
            const p1 = project3D(comet.trail[t].x, comet.trail[t].y, comet.trail[t].z, cx, cy, baseScale);
            const p2 = project3D(comet.trail[t + 1].x, comet.trail[t + 1].y, comet.trail[t + 1].z, cx, cy, baseScale);
            if (!p1 || !p2) continue;

            const tProgress = (t + 1) / comet.trail.length;
            ctx.beginPath();
            ctx.moveTo(p1.px, p1.py);
            ctx.lineTo(p2.px, p2.py);
            ctx.strokeStyle = comet.color;
            ctx.lineWidth = comet.size * tProgress * p2.scale;
            ctx.globalAlpha = Math.min(0.9, tProgress * 0.7);
            ctx.shadowBlur = 8;
            ctx.shadowColor = comet.glowColor;
            ctx.stroke();
          }
          ctx.restore();
        }

        // Head nucleus
        const headProj = project3D(comet.x, comet.y, comet.z, cx, cy, baseScale);
        if (headProj) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(headProj.px, headProj.py, comet.size * 1.8 * headProj.scale, 0, Math.PI * 2);
          ctx.fillStyle = "#ffffff";
          ctx.shadowBlur = 18;
          ctx.shadowColor = comet.glowColor;
          ctx.globalAlpha = 0.95;
          ctx.fill();
          ctx.restore();
        }

        // Reset if past screen bounds
        if (comet.y > 900 || Math.hypot(comet.x, comet.y, comet.z) > 2000) {
          comet.active = false;
          comet.spawnTimer = Math.random() * 160 + 90;
        }
      });

      // ----------------------------------------------------------------------
      // PASS D: 3D Distant Background Planets (4 Ethereal Worlds)
      // ----------------------------------------------------------------------
      bgPlanetsRef.current.forEach((bg) => {
        bg.angle += bg.driftSpeed * 0.0003;
        const currentX = bg.baseX * Math.cos(bg.angle) - bg.baseZ * Math.sin(bg.angle);
        const currentZ = bg.baseX * Math.sin(bg.angle) + bg.baseZ * Math.cos(bg.angle);
        const currentY = bg.baseY;

        const proj = project3D(currentX, currentY, currentZ, cx, cy, baseScale);
        if (!proj) return;

        const radius = bg.radius * proj.scale;

        ctx.save();
        // Atmospheric outer glow
        ctx.beginPath();
        ctx.arc(proj.px, proj.py, radius * 2.2, 0, Math.PI * 2);
        const auraGrad = ctx.createRadialGradient(proj.px, proj.py, radius * 0.8, proj.px, proj.py, radius * 2.2);
        auraGrad.addColorStop(0, bg.glowColor);
        auraGrad.addColorStop(1, "transparent");
        ctx.fillStyle = auraGrad;
        ctx.globalAlpha = 0.55;
        ctx.fill();

        // Planet Body
        ctx.beginPath();
        ctx.arc(proj.px, proj.py, radius, 0, Math.PI * 2);
        const sphereGrad = ctx.createRadialGradient(
          proj.px - radius * 0.35,
          proj.py - radius * 0.35,
          1,
          proj.px,
          proj.py,
          radius
        );
        sphereGrad.addColorStop(0, "#ffffff");
        sphereGrad.addColorStop(0.35, bg.color);
        sphereGrad.addColorStop(1, "#030712");
        ctx.fillStyle = sphereGrad;
        ctx.globalAlpha = 0.85;
        ctx.fill();

        // Planetary Ring if present
        if (bg.hasRing) {
          ctx.beginPath();
          ctx.ellipse(proj.px, proj.py, radius * 2.4, radius * 0.7, rotXRef.current * 0.35, 0, Math.PI * 2);
          ctx.strokeStyle = bg.ringColor || "rgba(255, 255, 255, 0.35)";
          ctx.lineWidth = 1.6 * proj.scale;
          ctx.globalAlpha = 0.5;
          ctx.stroke();
        }

        // Faint mysterious name label
        ctx.font = `500 ${Math.max(8, Math.round(9 * proj.scale))}px 'Fira Code', monospace`;
        ctx.fillStyle = "rgba(226, 232, 240, 0.4)";
        ctx.textAlign = "center";
        ctx.fillText(bg.name, proj.px, proj.py + radius + 11 * proj.scale);
        ctx.restore();
      });

      // ----------------------------------------------------------------------
      // PASS E: 3D Floating Heart Emojis (💖, ✨, 💕, 🤍, 🌸 With 3D Drag Motion)
      // ----------------------------------------------------------------------
      heartsRef.current.forEach((heart) => {
        const hx = heart.baseX + Math.sin(time * heart.speed + heart.phase) * 22;
        const hy = heart.baseY + Math.cos(time * heart.speed * 1.2 + heart.phase) * 18;
        const hz = heart.baseZ + Math.sin(time * heart.speed * 0.8 + heart.phase) * 26;

        const proj = project3D(hx, hy, hz, cx, cy, baseScale);
        if (!proj) return;

        const pulse = 0.5 + 0.4 * Math.sin(time * 0.002 + heart.phase);
        const fontSize = Math.max(9, Math.round(14 * proj.scale));

        ctx.save();
        ctx.font = `${fontSize}px 'Plus Jakarta Sans', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.globalAlpha = Math.max(0.2, Math.min(0.85, pulse * Math.min(1.2, proj.scale * 1.4)));
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(244, 63, 94, 0.7)";
        ctx.fillText(heart.emoji, proj.px, proj.py);
        ctx.restore();
      });

      // ----------------------------------------------------------------------
      // PASS F: Deep Solar Radiance & 3D Rotating Solar Flare Rays
      // ----------------------------------------------------------------------
      const sunProj = project3D(0, 0, 0, cx, cy, baseScale);
      if (sunProj) {
        ctx.save();
        const baseSunSize = 32 * sunProj.scale;
        const coronaPulse = 1 + 0.08 * Math.sin(time * 0.0016);
        const coronaRadius = baseSunSize * 3.8 * coronaPulse;

        // Radiant multi-stop solar corona
        const coronaGrad = ctx.createRadialGradient(
          sunProj.px,
          sunProj.py,
          baseSunSize * 0.6,
          sunProj.px,
          sunProj.py,
          coronaRadius
        );
        coronaGrad.addColorStop(0, "rgba(255, 255, 255, 0.75)");
        coronaGrad.addColorStop(0.25, "rgba(56, 189, 248, 0.5)");
        coronaGrad.addColorStop(0.55, "rgba(139, 92, 246, 0.25)");
        coronaGrad.addColorStop(0.8, "rgba(244, 63, 94, 0.12)");
        coronaGrad.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(sunProj.px, sunProj.py, coronaRadius, 0, Math.PI * 2);
        ctx.fillStyle = coronaGrad;
        ctx.globalAlpha = 0.85;
        ctx.fill();

        // 12 3D Solar Flare Rays rotating with camera perspective
        const rayCount = 12;
        ctx.lineWidth = 1.4 * sunProj.scale;
        for (let r = 0; r < rayCount; r++) {
          const rayAngle = (r / rayCount) * Math.PI * 2 + time * 0.0004 + rotYRef.current * 0.3;
          const rayLength = baseSunSize * (2.4 + 0.8 * Math.sin(time * 0.002 + r * 1.4));
          const rx2 = sunProj.px + Math.cos(rayAngle) * rayLength;
          const ry2 = sunProj.py + Math.sin(rayAngle) * rayLength * Math.cos(rotXRef.current * 0.5);

          ctx.beginPath();
          ctx.moveTo(sunProj.px, sunProj.py);
          ctx.lineTo(rx2, ry2);
          ctx.strokeStyle = r % 2 === 0 ? "rgba(56, 189, 248, 0.22)" : "rgba(251, 191, 36, 0.22)";
          ctx.stroke();
        }
        ctx.restore();
      }

      // ----------------------------------------------------------------------
      // PASS G: 3D Inclined Keplerian Elliptical Orbit Trails
      // ----------------------------------------------------------------------
      PORTFOLIO_DATA.planets.forEach((planet, index) => {
        const isHovered =
          hoveredRef.current === planet.id || pinnedBodyRef.current?.id === planet.id;
        const radius = planet.orbitRadius;
        const kParams = getPlanetKeplerParams(index);
        const segments = 64;

        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const pt = getKeplerPoint(radius, theta, kParams);
          const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
          if (!proj) continue;

          if (i === 0) {
            ctx.moveTo(proj.px, proj.py);
          } else {
            ctx.lineTo(proj.px, proj.py);
          }
        }

        ctx.strokeStyle = isHovered
          ? "rgba(56, 189, 248, 0.75)"
          : "rgba(255, 255, 255, 0.09)";
        ctx.lineWidth = isHovered ? 2.2 : 1;
        ctx.setLineDash(isHovered ? [] : [4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Wandering Halley-type comet orbit trail
      PORTFOLIO_DATA.comets.forEach((comet) => {
        const isHovered =
          hoveredRef.current === comet.id || pinnedBodyRef.current?.id === comet.id;
        const kParams = getCometKeplerParams(comet);
        const segments = 96;

        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const pt = getKeplerPoint(comet.orbitRadius, theta, kParams);
          const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
          if (!proj) continue;

          if (i === 0) {
            ctx.moveTo(proj.px, proj.py);
          } else {
            ctx.lineTo(proj.px, proj.py);
          }
        }

        ctx.strokeStyle = isHovered
          ? comet.color
          : "rgba(148, 163, 184, 0.16)";
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.setLineDash(isHovered ? [] : [3, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // ----------------------------------------------------------------------
      // PASS H: 3D Foreground Bodies — Planets, Moons & Comet (Sorted by Depth)
      // ----------------------------------------------------------------------
      const bodies: ProjectedBody[] = [];
      const planetFrames = new Map<string, PlanetFrame>();

      // Add Central Sun
      if (sunProj) {
        bodies.push({
          type: "sun",
          x: sunProj.px,
          y: sunProj.py,
          z: sunProj.pz,
          size: 28 * sunProj.scale,
          scale: sunProj.scale,
          alpha: 1,
        });
      }

      // Update angles & add planets on their Keplerian ellipses
      PORTFOLIO_DATA.planets.forEach((planet, index) => {
        const isHovered = hoveredRef.current === planet.id;
        const isPinned = pinnedBodyRef.current?.id === planet.id;

        // If not paused and not hovered, advance planetary angle
        if (!isPausedRef.current && !isHovered && !isPinned) {
          anglesRef.current[index] += planet.orbitSpeed * 0.8;
        }

        const angle = anglesRef.current[index];
        const radius = planet.orbitRadius;
        const kParams = getPlanetKeplerParams(index);
        const pt = getKeplerPoint(radius, angle, kParams);

        const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
        if (!proj) return;

        planetFrames.set(planet.id, { world: pt, proj });

        const depthFactor = (proj.pz + 450) / 900;
        const alpha = Math.max(0.4, Math.min(1.0, 0.5 + depthFactor * 0.5));

        bodies.push({
          type: "planet",
          planet,
          world: pt,
          x: proj.px,
          y: proj.py,
          z: proj.pz,
          size: planet.size * proj.scale,
          scale: proj.scale,
          alpha,
        });
      });

      // Draw local lunar orbit rings only when a moon or its parent is active
      PORTFOLIO_DATA.moons.forEach((moon) => {
        const parentFrame = planetFrames.get(moon.parentPlanetId);
        if (!parentFrame) return;

        const isMoonHovered =
          hoveredRef.current === moon.id || pinnedBodyRef.current?.id === moon.id;
        const isParentHovered =
          hoveredRef.current === moon.parentPlanetId ||
          pinnedBodyRef.current?.id === moon.parentPlanetId;
        if (!isMoonHovered && !isParentHovered) return;

        const segments = 48;
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const theta = (i / segments) * Math.PI * 2;
          const offset = getMoonOffset(moon, theta);
          const world = {
            x: parentFrame.world.x + offset.x,
            y: parentFrame.world.y + offset.y,
            z: parentFrame.world.z + offset.z,
          };
          const proj = project3D(world.x, world.y, world.z, cx, cy, baseScale);
          if (!proj) continue;
          if (i === 0) {
            ctx.moveTo(proj.px, proj.py);
          } else {
            ctx.lineTo(proj.px, proj.py);
          }
        }

        ctx.strokeStyle = isMoonHovered
          ? "rgba(186, 230, 253, 0.62)"
          : "rgba(226, 232, 240, 0.28)";
        ctx.lineWidth = isMoonHovered ? 1.6 : 1;
        ctx.setLineDash([3, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Add moons orbiting their parent planets in 3D
      PORTFOLIO_DATA.moons.forEach((moon, index) => {
        const parentFrame = planetFrames.get(moon.parentPlanetId);
        if (!parentFrame) return;

        const isHovered =
          hoveredRef.current === moon.id ||
          hoveredRef.current === moon.parentPlanetId;
        const isPinned =
          pinnedBodyRef.current?.id === moon.id ||
          pinnedBodyRef.current?.id === moon.parentPlanetId;
        if (!isPausedRef.current && !isHovered && !isPinned) {
          moonAnglesRef.current[index] += moon.orbitSpeed * 0.8;
        }

        const offset = getMoonOffset(moon, moonAnglesRef.current[index]);
        const world = {
          x: parentFrame.world.x + offset.x,
          y: parentFrame.world.y + offset.y,
          z: parentFrame.world.z + offset.z,
        };
        const proj = project3D(world.x, world.y, world.z, cx, cy, baseScale);
        if (!proj) return;

        const depthFactor = (proj.pz + 450) / 900;
        const alpha = Math.max(0.4, Math.min(1.0, 0.5 + depthFactor * 0.5));

        bodies.push({
          type: "moon",
          moon,
          world,
          x: proj.px,
          y: proj.py,
          z: proj.pz,
          size: moon.size * proj.scale,
          scale: proj.scale,
          alpha,
        });
      });

      // Add Halley-type comet body (Warp-Drive) on its eccentric orbit
      PORTFOLIO_DATA.comets.forEach((comet, index) => {
        const isHovered = hoveredRef.current === comet.id;
        const isPinned = pinnedBodyRef.current?.id === comet.id;
        if (!isPausedRef.current && !isHovered && !isPinned) {
          cometAnglesRef.current[index] += comet.orbitSpeed * 0.8;
        }

        const pt = getKeplerPoint(
          comet.orbitRadius,
          cometAnglesRef.current[index],
          getCometKeplerParams(comet)
        );
        const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
        if (!proj) return;

        const depthFactor = (proj.pz + 450) / 900;
        const alpha = Math.max(0.4, Math.min(1.0, 0.5 + depthFactor * 0.5));

        bodies.push({
          type: "comet",
          comet,
          world: pt,
          x: proj.px,
          y: proj.py,
          z: proj.pz,
          size: comet.size * proj.scale,
          scale: proj.scale,
          alpha,
        });
      });

      // Sort bodies from back (lowest z) to front (highest z)
      bodies.sort((a, b) => a.z - b.z);

      // Determine if any orbiting body is in front of the sun (higher pz = closer to camera)
      // Throttled: only evaluate every 6 frames to avoid hammering React state
      depthCheckCounterRef.current += 1;
      if (depthCheckCounterRef.current >= 6) {
        depthCheckCounterRef.current = 0;
        const sunBody = bodies.find((b) => b.type === "sun");
        const sunPz = sunBody ? sunBody.z : 0;
        const anyBodyInFront = bodies.some(
          (b) => b.type !== "sun" && b.z > sunPz
        );
        if (anyBodyInFront !== medallionBehindRef.current) {
          medallionBehindRef.current = anyBodyInFront;
          setMedallionBehind(anyBodyInFront);
        }
      }

      // Render sorted bodies
      bodies.forEach((body) => {
        if (body.type === "sun") {
          // Sun body exists in bodies[] purely for depth sorting.
          // The HTML medallion div is the visual center — we only draw a very
          // faint pulsing glow ring here so there is NO opaque fill covering the photo.
          if (medallionBehindRef.current) {
            // When photo is behind planets, draw a subtle placeholder glow
            ctx.save();
            const glowGrad = ctx.createRadialGradient(
              body.x, body.y, 0,
              body.x, body.y, body.size * 1.2
            );
            glowGrad.addColorStop(0, "rgba(56, 189, 248, 0.18)");
            glowGrad.addColorStop(1, "transparent");
            ctx.beginPath();
            ctx.arc(body.x, body.y, body.size * 1.2, 0, Math.PI * 2);
            ctx.fillStyle = glowGrad;
            ctx.fill();
            ctx.restore();
          }
          // When photo is on top (default), draw nothing — photo covers this area
        } else if (body.type === "planet" && body.planet) {
          const planet = body.planet;
          const isHovered =
            hoveredRef.current === planet.id || pinnedBodyRef.current?.id === planet.id;
          const radius = (planet.size + (isHovered ? 4 : 0)) * body.scale;

          ctx.save();

          // Planet Outer Aura Glow
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius * 1.9, 0, Math.PI * 2);
          ctx.fillStyle = planet.color;
          ctx.shadowBlur = isHovered ? 32 : 14;
          ctx.shadowColor = planet.glowColor;
          ctx.globalAlpha = isHovered ? 0.95 : body.alpha * 0.75;
          ctx.fill();

          // Planet Sphere Gradient (Day/Night 3D Lighting)
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius, 0, Math.PI * 2);
          const grad = ctx.createRadialGradient(
            body.x - radius * 0.35,
            body.y - radius * 0.35,
            1,
            body.x,
            body.y,
            radius
          );
          grad.addColorStop(0, "#ffffff");
          grad.addColorStop(0.3, planet.color);
          grad.addColorStop(1, "#02040a");
          ctx.fillStyle = grad;
          ctx.globalAlpha = 1;
          ctx.fill();

          // Special 3D Ring for Saturn (My_Nepse_Diary)
          if (planet.id === "my-nepse-diary") {
            ctx.beginPath();
            ctx.ellipse(
              body.x,
              body.y,
              radius * 2.2,
              radius * 0.8,
              rotXRef.current * 0.4,
              0,
              Math.PI * 2
            );
            ctx.strokeStyle = "rgba(226, 232, 240, 0.65)";
            ctx.lineWidth = 2 * body.scale;
            ctx.stroke();
          }

          // Planet Name Tag
          ctx.font = `600 ${Math.max(9, Math.round(11 * body.scale))}px 'Fira Code', monospace`;
          ctx.fillStyle = isHovered ? "#38bdf8" : `rgba(226, 232, 240, ${body.alpha * 0.85})`;
          ctx.textAlign = "center";
          ctx.fillText(planet.name, body.x, body.y + radius + 15 * body.scale);

          ctx.restore();
        } else if (body.type === "moon" && body.moon) {
          const moon = body.moon;
          const isHovered =
            hoveredRef.current === moon.id || pinnedBodyRef.current?.id === moon.id;
          const parentHighlighted =
            hoveredRef.current === moon.parentPlanetId ||
            pinnedBodyRef.current?.id === moon.parentPlanetId;
          const radius = Math.max(2.6, (moon.size + (isHovered ? 2 : 0)) * body.scale);

          ctx.save();

          // Soft lunar halo
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = moon.color;
          ctx.shadowBlur = isHovered ? 24 : 10;
          ctx.shadowColor = moon.glowColor;
          ctx.globalAlpha = isHovered ? 0.55 : body.alpha * 0.3;
          ctx.fill();

          // Moon sphere with day/night lighting
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius, 0, Math.PI * 2);
          const moonGrad = ctx.createRadialGradient(
            body.x - radius * 0.35,
            body.y - radius * 0.35,
            0.5,
            body.x,
            body.y,
            radius
          );
          moonGrad.addColorStop(0, "#ffffff");
          moonGrad.addColorStop(0.38, moon.color);
          moonGrad.addColorStop(1, "#02040a");
          ctx.fillStyle = moonGrad;
          ctx.globalAlpha = 1;
          ctx.fill();

          // The_Moon gets a phase-like crescent shadow
          if (moon.id === "the-moon") {
            ctx.save();
            ctx.beginPath();
            ctx.arc(body.x, body.y, radius, 0, Math.PI * 2);
            ctx.clip();
            ctx.beginPath();
            ctx.arc(body.x + radius * 0.55, body.y - radius * 0.15, radius * 0.95, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(2, 4, 10, 0.72)";
            ctx.fill();
            ctx.restore();
          }

          // Labels appear only when the moon or its parent is active
          if (isHovered || parentHighlighted) {
            ctx.font = `600 ${Math.max(8, Math.round(10 * body.scale))}px 'Fira Code', monospace`;
            ctx.fillStyle = isHovered
              ? moon.color
              : `rgba(226, 232, 240, ${Math.min(0.9, 0.45 + body.alpha * 0.35)})`;
            ctx.textAlign = "center";
            ctx.fillText(moon.name, body.x, body.y - radius - 8 * body.scale);
          }

          ctx.restore();
        } else if (body.type === "comet" && body.comet) {
          const comet = body.comet;
          const isHovered =
            hoveredRef.current === comet.id || pinnedBodyRef.current?.id === comet.id;
          const radius = Math.max(3, (comet.size + (isHovered ? 2.5 : 0)) * body.scale);
          const world = body.world ?? { x: 0, y: 0, z: 0 };
          const tailWorld = {
            x: world.x * 1.28,
            y: world.y * 1.28,
            z: world.z * 1.28,
          };
          const tailProj = project3D(tailWorld.x, tailWorld.y, tailWorld.z, cx, cy, baseScale);

          ctx.save();

          // Luminous comet tail streaming away from the sun
          if (tailProj) {
            const tailGrad = ctx.createLinearGradient(body.x, body.y, tailProj.px, tailProj.py);
            tailGrad.addColorStop(0, "rgba(224, 242, 254, 0.85)");
            tailGrad.addColorStop(0.25, "rgba(125, 211, 252, 0.5)");
            tailGrad.addColorStop(0.65, "rgba(167, 139, 250, 0.22)");
            tailGrad.addColorStop(1, "rgba(167, 139, 250, 0)");

            ctx.beginPath();
            ctx.moveTo(body.x, body.y);
            ctx.lineTo(tailProj.px, tailProj.py);
            ctx.strokeStyle = tailGrad;
            ctx.lineWidth = Math.max(2, 7 * body.scale);
            ctx.lineCap = "round";
            ctx.shadowBlur = isHovered ? 26 : 16;
            ctx.shadowColor = comet.glowColor;
            ctx.globalAlpha = isHovered ? 1 : body.alpha * 0.85;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(body.x, body.y);
            ctx.lineTo(
              body.x + (tailProj.px - body.x) * 0.82,
              body.y + (tailProj.py - body.y) * 0.82
            );
            ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
            ctx.lineWidth = Math.max(1, 2.4 * body.scale);
            ctx.stroke();
          }

          // Coma and bright nucleus
          ctx.globalAlpha = isHovered ? 0.45 : body.alpha * 0.28;
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = comet.color;
          ctx.shadowBlur = isHovered ? 32 : 20;
          ctx.shadowColor = comet.glowColor;
          ctx.fill();

          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(body.x, body.y, radius, 0, Math.PI * 2);
          const cometGrad = ctx.createRadialGradient(
            body.x - radius * 0.35,
            body.y - radius * 0.35,
            0.5,
            body.x,
            body.y,
            radius
          );
          cometGrad.addColorStop(0, "#ffffff");
          cometGrad.addColorStop(0.4, comet.color);
          cometGrad.addColorStop(1, "#02040a");
          ctx.fillStyle = cometGrad;
          ctx.fill();

          const cometLabel = isHovered
            ? `${comet.cometName} · ${comet.name}`
            : comet.cometName;
          ctx.font = `600 ${Math.max(9, Math.round(11 * body.scale))}px 'Fira Code', monospace`;
          ctx.fillStyle = isHovered ? comet.color : `rgba(226, 232, 240, ${body.alpha * 0.85})`;
          ctx.textAlign = "center";
          ctx.fillText(cometLabel, body.x, body.y + radius + 15 * body.scale);

          ctx.restore();
        }
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animId);
    };
  }, [project3D, getKeplerPoint, getPlanetKeplerParams]);

  // Mouse wheel Zoom event listener (with passive: false to prevent outer page scroll)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomDelta = -e.deltaY * 0.0015;
      targetZoomRef.current = Math.max(0.45, Math.min(2.5, targetZoomRef.current + zoomDelta));
    };

    canvas.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      canvas.removeEventListener("wheel", handleWheel);
    };
  }, []);

  // 2.5D Identity Core Interactive Handlers (Open GitHub on Click, Rotate on Drag)
  const handleCoreMouseDown = (e: React.MouseEvent) => {
    coreMouseDownPosRef.current = { x: e.clientX, y: e.clientY };
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleCoreClick = (e: React.MouseEvent) => {
    if (coreMouseDownPosRef.current) {
      const dist = Math.hypot(
        e.clientX - coreMouseDownPosRef.current.x,
        e.clientY - coreMouseDownPosRef.current.y
      );
      coreMouseDownPosRef.current = null;
      if (dist <= 10) {
        e.stopPropagation();
        playClickSound();
        window.open("https://github.com/jagdishsah126/jagdishsah126", "_blank", "noopener,noreferrer");
      }
    }
  };

  const handleCoreTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      coreMouseDownPosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      isDraggingRef.current = true;
      lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleCoreTouchEnd = (e: React.TouchEvent) => {
    if (coreMouseDownPosRef.current && e.changedTouches.length > 0) {
      const dist = Math.hypot(
        e.changedTouches[0].clientX - coreMouseDownPosRef.current.x,
        e.changedTouches[0].clientY - coreMouseDownPosRef.current.y
      );
      coreMouseDownPosRef.current = null;
      if (dist <= 14) {
        e.stopPropagation();
        playClickSound();
        window.open("https://github.com/jagdishsah126/jagdishsah126", "_blank", "noopener,noreferrer");
      }
    }
    isDraggingRef.current = false;
  };

  const setHoveredBodyById = (body: ProjectBody | null) => {
    const nextId = body?.id ?? null;
    if (hoveredRef.current === nextId) return;
    hoveredRef.current = nextId;
    setHoveredBody(body);
    if (body) {
      if (isProjectPlanet(body)) {
        playPlanetHoverSound(300 + body.solarIndex * 45);
      } else if (isProjectMoon(body)) {
        playPlanetHoverSound(520);
      } else {
        playPlanetHoverSound(410);
      }
    }
  };

  // Hit-test 3D projected planets, moons, and the comet. Mirrors the render loop.
  const findBodyAt = (clientX: number, clientY: number): ProjectBody | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const mouseX = clientX - rect.left;
    const mouseY = clientY - rect.top;
    const width = rect.width;
    const height = rect.height;
    const cx = width / 2;
    const cy = height / 2;
    const baseScale = getBaseScale(width, height, isFullscreenRef.current);

    let bestBody: ProjectBody | null = null;
    let bestScore = Infinity;

    const consider = (body: ProjectBody, px: number, py: number, hitRadius: number) => {
      const dist = Math.hypot(mouseX - px, mouseY - py);
      if (dist > hitRadius) return;
      const score = dist / hitRadius;
      if (score < bestScore) {
        bestScore = score;
        bestBody = body;
      }
    };

    const parentFrames = new Map<string, { x: number; y: number; z: number }>();

    PORTFOLIO_DATA.planets.forEach((planet, index) => {
      const angle = anglesRef.current[index];
      const radius = planet.orbitRadius;
      const kParams = getPlanetKeplerParams(index);
      const pt = getKeplerPoint(radius, angle, kParams);
      const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
      if (!proj) return;

      parentFrames.set(planet.id, pt);
      consider(
        planet,
        proj.px,
        proj.py,
        Math.max(planet.size * proj.scale + 16, 26)
      );
    });

    PORTFOLIO_DATA.moons.forEach((moon, index) => {
      const parentWorld = parentFrames.get(moon.parentPlanetId);
      if (!parentWorld) return;
      const offset = getMoonOffset(moon, moonAnglesRef.current[index]);
      const world = {
        x: parentWorld.x + offset.x,
        y: parentWorld.y + offset.y,
        z: parentWorld.z + offset.z,
      };
      const proj = project3D(world.x, world.y, world.z, cx, cy, baseScale);
      if (!proj) return;
      consider(
        moon,
        proj.px,
        proj.py,
        Math.max(moon.size * proj.scale + 14, 19)
      );
    });

    PORTFOLIO_DATA.comets.forEach((comet, index) => {
      const pt = getKeplerPoint(
        comet.orbitRadius,
        cometAnglesRef.current[index],
        getCometKeplerParams(comet)
      );
      const proj = project3D(pt.x, pt.y, pt.z, cx, cy, baseScale);
      if (!proj) return;
      consider(
        comet,
        proj.px,
        proj.py,
        Math.max(comet.size * proj.scale + 16, 22)
      );
    });

    return bestBody;
  };

  // 3D drag tracking shared by mouse, touch and the central medallion.
  const dragDistanceRef = useRef<number>(0);
  const lastTouchEndRef = useRef<number>(0);

  const handleClickCanvas = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // A drag should rotate the camera, not pin a planet; touch taps are handled above.
    if (dragDistanceRef.current > 6 || Date.now() - lastTouchEndRef.current < 500) return;
    const hit = findBodyAt(e.clientX, e.clientY);
    if (hit) {
      playClickSound();
      setHoveredBodyById(hit);
      updatePinnedBody(hit);
    }
  };

  // Mouse drag rotation shared by the canvas and the central medallion.
  const rotateFromPointer = (clientX: number, clientY: number) => {
    const deltaX = clientX - lastMousePosRef.current.x;
    const deltaY = clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: clientX, y: clientY };
    dragDistanceRef.current += Math.hypot(deltaX, deltaY);

    targetRotYRef.current += deltaX * 0.006;
    targetRotXRef.current = Math.max(-0.2, Math.min(1.4, targetRotXRef.current + deltaY * 0.006));
  };

  // Release dragging even when the pointer is lifted outside the canvas.
  useEffect(() => {
    const releaseDrag = () => {
      isDraggingRef.current = false;
    };
    window.addEventListener("mouseup", releaseDrag);
    window.addEventListener("blur", releaseDrag);
    return () => {
      window.removeEventListener("mouseup", releaseDrag);
      window.removeEventListener("blur", releaseDrag);
    };
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    dragDistanceRef.current = 0;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // Handle 3D rotation if dragging with smooth target refs
    if (isDraggingRef.current) {
      rotateFromPointer(e.clientX, e.clientY);
      return;
    }

    // Hit-testing for planet hover in 3D projection
    const hit = findBodyAt(e.clientX, e.clientY);
    if (hit) {
      setHoveredBodyById(hit);
    } else if (!isOverTooltipRef.current) {
      setHoveredBodyById(null);
    }
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleMouseLeave = () => {
    isDraggingRef.current = false;
    if (!isOverTooltipRef.current) {
      setHoveredBodyById(null);
    }
  };

  const handleCanvasKeyDown = (e: React.KeyboardEvent<HTMLCanvasElement>) => {
    const rotateStep = 0.12;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetRotYRef.current -= rotateStep;
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      targetRotYRef.current += rotateStep;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      targetRotXRef.current = Math.max(-0.2, targetRotXRef.current - rotateStep);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      targetRotXRef.current = Math.min(1.4, targetRotXRef.current + rotateStep);
    } else if (e.key === "+" || e.key === "=") {
      e.preventDefault();
      handleZoomIn();
    } else if (e.key === "-" || e.key === "_") {
      e.preventDefault();
      handleZoomOut();
    } else if (e.key === " ") {
      e.preventDefault();
      isPausedRef.current = !isPausedRef.current;
      setIsPaused(isPausedRef.current);
    }
  };

  // Touch support for 3D rotation, pinch zoom & tap-to-inspect
  const touchStartRef = useRef<{ x: number; y: number; dist?: number; originX?: number; originY?: number; moved?: boolean }>({ x: 0, y: 0 });

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
        originX: e.touches[0].clientX,
        originY: e.touches[0].clientY,
        moved: false,
      };
    } else if (e.touches.length === 2) {
      const dist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      touchStartRef.current = {
        x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
        y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
        dist,
        moved: true,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      const deltaX = e.touches[0].clientX - touchStartRef.current.x;
      const deltaY = e.touches[0].clientY - touchStartRef.current.y;
      if (
        Math.hypot(
          e.touches[0].clientX - (touchStartRef.current.originX ?? e.touches[0].clientX),
          e.touches[0].clientY - (touchStartRef.current.originY ?? e.touches[0].clientY)
        ) > 8
      ) {
        touchStartRef.current.moved = true;
      }
      touchStartRef.current.x = e.touches[0].clientX;
      touchStartRef.current.y = e.touches[0].clientY;

      // Keep vertical swipes for page scrolling; horizontal drags rotate the system.
      if (Math.abs(deltaX) >= Math.abs(deltaY)) {
        targetRotYRef.current += deltaX * 0.007;
      }
    } else if (e.touches.length === 2 && touchStartRef.current.dist) {
      const newDist = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      const scaleDelta = (newDist - touchStartRef.current.dist) * 0.004;
      touchStartRef.current.dist = newDist;
      targetZoomRef.current = Math.max(0.45, Math.min(2.5, targetZoomRef.current + scaleDelta));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLCanvasElement>) => {
    lastTouchEndRef.current = Date.now();
    if (!touchStartRef.current.moved && e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      const hit = findBodyAt(touch.clientX, touch.clientY);
      if (hit) {
        playClickSound();
        setHoveredBodyById(hit);
        updatePinnedBody(hit);
      }
    }
    touchStartRef.current = { x: 0, y: 0 };
  };

  // Determine active body to display (either hovered or pinned)
  const activeDisplayBody = pinnedBody || hoveredBody;
  const activeParentPlanet =
    activeDisplayBody && isProjectMoon(activeDisplayBody)
      ? PORTFOLIO_DATA.planets.find((planet) => planet.id === activeDisplayBody.parentPlanetId) ??
        null
      : null;

  return (
    <div
      ref={containerRef}
      className={`select-none transition-all duration-300 ${
        isFullscreen
          ? "fixed inset-0 z-50 w-screen h-screen bg-[#02040a] flex items-center justify-center overflow-hidden"
          : "relative w-full h-[680px] md:h-[780px] lg:h-[840px] flex items-center justify-center overflow-hidden"
      }`}
    >
      {/* Edge gradient blending masks (active in embedded mode so stars seamlessly melt into dark space) */}
      {!isFullscreen && (
        <>
          <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-space-void via-space-void/60 to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-space-void via-space-void/60 to-transparent pointer-events-none z-10" />
        </>
      )}

      {/* Fullscreen Mode Top HUD */}
      {isFullscreen && (
        <>
          <div className="absolute top-5 left-5 z-30 flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-space-card/90 border border-cyan-400/30 text-xs font-mono text-cyan-300 backdrop-blur-md shadow-xl animate-in fade-in duration-200">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="hidden sm:inline font-semibold">COSMIC OBSERVATORY</span>
            <span className="text-slate-400">
              • {PORTFOLIO_DATA.planets.length} Planets • {PORTFOLIO_DATA.moons.length} Moons •{" "}
              {PORTFOLIO_DATA.comets.length} Comet
            </span>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Exit fullscreen"
            className="absolute top-5 right-5 z-30 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/50 text-xs font-mono font-semibold text-cyan-200 backdrop-blur-md transition-all shadow-[0_0_15px_rgba(56,189,248,0.3)] group animate-in fade-in duration-200"
            title="Exit Fullscreen (Esc)"
          >
            <Minimize2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            <span>Exit Fullscreen</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 rounded bg-black/40 text-[10px] text-cyan-300 font-mono">ESC</kbd>
          </button>
        </>
      )}

      {/* 3D Cosmic Canvas */}
      <canvas
        ref={canvasRef}
        tabIndex={0}
        aria-label={`Interactive 3D solar system of ${PORTFOLIO_DATA.planets.length} engineering projects, ${PORTFOLIO_DATA.moons.length} moons, and Halley's Comet. Drag or use arrow keys to rotate, scroll or plus and minus keys to zoom, space to pause, or use the controls below.`}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onClick={handleClickCanvas}
        onKeyDown={handleCanvasKeyDown}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-pan-y z-10"
      />

      {/* Center 3D Dual-Sided Celestial Medallion */}
      {(() => {
        const yawDeg = (rotYRef.current * 180) / Math.PI;
        const pitchDeg = (rotXRef.current * 180) / Math.PI - 55;
        const isFacingBack = isFacingBackState;

        return (
          <div
            className={`absolute flex flex-col items-center justify-center transition-[z-index] ${
              medallionBehind ? "z-[5]" : "z-20"
            }`}
          >
            {/* 3D Perspective Anchor Wrapper */}
            <div
              className="relative w-28 h-28 md:w-32 md:h-32 flex items-center justify-center"
              style={{ perspective: "1000px" }}
            >
              {/* Outer 3D Cosmic Accretion Rings with Energy Pulse Nodes */}
              <div
                ref={ring1Ref}
                className="absolute -inset-5 rounded-full border border-cyan-400/35 animate-spin [animation-duration:26s] pointer-events-none"
                style={{
                  transform: `rotateX(${pitchDeg * 0.7}deg) rotateZ(15deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Luminous orbital energy node */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_#38bdf8,0_0_14px_#38bdf8]" />
              </div>

              <div
                ref={ring2Ref}
                className="absolute -inset-3 rounded-full border border-violet-500/40 animate-spin [animation-duration:16s] [animation-direction:reverse] pointer-events-none"
                style={{
                  transform: `rotateX(${pitchDeg * 0.7}deg) rotateZ(-25deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Counter-orbital energy node */}
                <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 rounded-full bg-violet-300 shadow-[0_0_8px_#a855f7,0_0_14px_#a855f7]" />
              </div>

              {/* Atmospheric Coronal Resonance Glow */}
              <div
                className={`absolute -inset-7 rounded-full blur-2xl transition-all duration-700 pointer-events-none ${
                  isFacingBack
                    ? "bg-gradient-to-r from-violet-600/35 via-amber-500/25 to-purple-600/25"
                    : "bg-gradient-to-r from-cyan-500/35 via-emerald-500/25 to-blue-600/25"
                } animate-pulse`}
              />

              {/* The Rotating 2.5D Dual-Sided Identity Core */}
              <div
                ref={medallionWrapperRef}
                role="button"
                tabIndex={0}
                aria-label="Open Jagdish Sah GitHub profile in a new tab"
                onMouseDown={handleCoreMouseDown}
                onMouseMove={(e) => {
                  if (isDraggingRef.current) {
                    rotateFromPointer(e.clientX, e.clientY);
                  }
                }}
                onMouseUp={() => {
                  isDraggingRef.current = false;
                }}
                onClick={handleCoreClick}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    e.stopPropagation();
                    playClickSound();
                    window.open(
                      "https://github.com/jagdishsah126/jagdishsah126",
                      "_blank",
                      "noopener,noreferrer"
                    );
                  }
                }}
                onTouchStart={handleCoreTouchStart}
                onTouchEnd={handleCoreTouchEnd}
                className="relative w-full h-full rounded-full transition-transform duration-75 cursor-pointer select-none group/core"
                style={{
                  transformStyle: "preserve-3d",
                  transform: `rotateX(${pitchDeg * 0.4}deg) rotateY(${yawDeg}deg)`,
                }}
                title="Click to open GitHub Master Hub: jagdishsah126"
              >
                {/* Interactive Core Hover Floating Pill */}
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover/core:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-30">
                  <span className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-black/85 border border-cyan-400/50 text-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.4)] flex items-center gap-1">
                    <span>github.com/jagdishsah126</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </span>
                </div>

                {/* SIDE A: Creative Horizon / Builder Avatar (Front Face) */}
                <div
                  className="absolute inset-0 rounded-full select-none"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Layer 1: Deep Cosmic Nebula & Celestial Ring Backing (translateZ: -10px) */}
                  <div
                    className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-950 via-space-void to-black shadow-[0_0_24px_rgba(56,189,248,0.4)] pointer-events-none"
                    style={{
                      transform: "translateZ(-10px)",
                      backfaceVisibility: "hidden",
                    }}
                  />

                  {/* Layer 2: Preserved Portrait Image with Ambient Depth Vignette (translateZ: 0px) */}
                  <div
                    className="absolute inset-0 rounded-full overflow-hidden border-2 border-cyan-400/80 shadow-[0_0_25px_rgba(56,189,248,0.5)] bg-space-void pointer-events-none"
                    style={{
                      transform: "translateZ(0px)",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <Image
                      src={PORTFOLIO_DATA.personal.avatarImg}
                      alt="Jagdish Sah Creative Avatar"
                      fill
                      className="object-cover group-hover/core:scale-105 transition-transform duration-500"
                      priority
                    />
                    {/* Inner Ambient Occlusion Vignette (makes subject pop forward in 2.5D) */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 50%, transparent 55%, rgba(2, 6, 23, 0.55) 100%)",
                      }}
                    />
                  </div>

                  {/* Layer 3: Atmospheric Fresnel Rim Light & Chromatic Edge (translateZ: 8px) */}
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      transform: "translateZ(8px)",
                      backfaceVisibility: "hidden",
                      boxShadow:
                        "inset 0 0 16px rgba(56, 189, 248, 0.45), 0 0 16px rgba(56, 189, 248, 0.35)",
                      border: "1px solid rgba(224, 242, 254, 0.4)",
                    }}
                  />

                  {/* Layer 4: Spherical Convex Lens & Dynamic Specular Glint (translateZ: 18px) */}
                  <div
                    ref={frontGlintRef}
                    className="absolute inset-0 rounded-full pointer-events-none transition-transform duration-75"
                    style={{
                      transform: "translateZ(18px)",
                      backfaceVisibility: "hidden",
                      background:
                        "radial-gradient(ellipse 65% 40% at 36% 28%, rgba(255, 255, 255, 0.38) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 75%)",
                    }}
                  />
                </div>

                {/* SIDE B: Professional Citadel / Formal Portrait (Back Face) */}
                <div
                  className="absolute inset-0 rounded-full select-none"
                  style={{
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    transformStyle: "preserve-3d",
                  }}
                >
                  {/* Layer 1: Deep Cosmic Nebula & Celestial Ring Backing (translateZ: -10px) */}
                  <div
                    className="absolute -inset-1 rounded-full bg-gradient-to-br from-violet-950 via-space-void to-black shadow-[0_0_24px_rgba(139,92,246,0.4)] pointer-events-none"
                    style={{
                      transform: "translateZ(-10px)",
                      backfaceVisibility: "hidden",
                    }}
                  />

                  {/* Layer 2: Preserved Portrait Image with Ambient Depth Vignette (translateZ: 0px) */}
                  <div
                    className="absolute inset-0 rounded-full overflow-hidden border-2 border-violet-400/80 shadow-[0_0_25px_rgba(139,92,246,0.5)] bg-space-void pointer-events-none"
                    style={{
                      transform: "translateZ(0px)",
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <Image
                      src={PORTFOLIO_DATA.personal.formalPhoto}
                      alt="Jagdish Sah Executive Portrait"
                      fill
                      className="object-cover group-hover/core:scale-105 transition-transform duration-500"
                      priority
                    />
                    {/* Inner Ambient Occlusion Vignette (makes subject pop forward in 2.5D) */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 50%, transparent 55%, rgba(2, 6, 23, 0.55) 100%)",
                      }}
                    />
                  </div>

                  {/* Layer 3: Atmospheric Fresnel Rim Light & Chromatic Edge (translateZ: 8px) */}
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      transform: "translateZ(8px)",
                      backfaceVisibility: "hidden",
                      boxShadow:
                        "inset 0 0 16px rgba(168, 85, 247, 0.45), 0 0 16px rgba(168, 85, 247, 0.35)",
                      border: "1px solid rgba(243, 232, 255, 0.4)",
                    }}
                  />

                  {/* Layer 4: Spherical Convex Lens & Dynamic Specular Glint (translateZ: 18px) */}
                  <div
                    ref={backGlintRef}
                    className="absolute inset-0 rounded-full pointer-events-none transition-transform duration-75"
                    style={{
                      transform: "translateZ(18px)",
                      backfaceVisibility: "hidden",
                      background:
                        "radial-gradient(ellipse 65% 40% at 36% 28%, rgba(254, 243, 199, 0.35) 0%, rgba(254, 243, 199, 0.08) 45%, transparent 75%)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Dynamic Dimensional Identity Badge & Interactive GitHub Master Hub Link */}
            <a
              href="https://github.com/jagdishsah126/jagdishsah126"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                playClickSound();
              }}
              className="mt-3 text-center transition-all duration-300 pointer-events-auto group/badge inline-block"
              title="Open GitHub Master Hub: jagdishsah126"
            >
              <span
                className={`text-[11px] font-mono tracking-widest px-3 py-1 rounded-full backdrop-blur-md border shadow-lg transition-all duration-300 inline-flex items-center gap-1.5 ${
                  isFacingBack
                    ? "text-violet-200 border-violet-400/40 bg-violet-950/80 group-hover/badge:border-violet-300 group-hover/badge:bg-violet-900/90 shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                    : "text-cyan-200 border-cyan-400/40 bg-cyan-950/80 group-hover/badge:border-cyan-300 group-hover/badge:bg-cyan-900/90 shadow-[0_0_20px_rgba(56,189,248,0.35)]"
                }`}
              >
                <span>{isFacingBack ? "✦ PROFESSIONAL CITADEL ✦" : "✦ CREATIVE HORIZON ✦"}</span>
                <ExternalLink className="w-3 h-3 opacity-60 group-hover/badge:opacity-100 group-hover/badge:translate-x-0.5 transition-all" />
              </span>
              <span className="block text-[9px] font-mono text-slate-400 mt-1 opacity-75 group-hover/badge:opacity-100 transition-opacity">
                {isFacingBack
                  ? "Executive Profile & NEPSE Analyst • Click to View GitHub"
                  : "Creative Builder & Autonomous Systems • Click to View GitHub"}
              </span>
            </a>
          </div>
        );
      })()}

      {/* Stable, Zero-Flicker Celestial Body Inspection Card */}
      {activeDisplayBody && (
        <div
          onMouseEnter={() => {
            isOverTooltipRef.current = true;
          }}
          onMouseLeave={() => {
            isOverTooltipRef.current = false;
            if (!pinnedBodyRef.current) {
              setHoveredBodyById(null);
            }
          }}
          className={`absolute z-30 ${isFullscreen ? "top-20" : "top-6"} right-3 left-3 sm:left-auto sm:right-6 sm:w-80 max-w-[calc(100vw-1.5rem)] p-5 cosmic-glass shadow-2xl border-cyan-400/40 backdrop-blur-xl animate-in fade-in zoom-in-95 duration-150`}
        >
          {/* Card Header */}
          <div className="flex items-center justify-between gap-2 mb-2">
            <span
              style={{ color: activeDisplayBody.color }}
              className="text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {activeDisplayBody.codename}
            </span>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/10 text-slate-300">
                {activeDisplayBody.status}
              </span>
              {pinnedBody && (
                <button
                  type="button"
                  onClick={closeInspection}
                  aria-label="Close body inspection"
                  className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
                  title="Close inspection"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <h4 className="text-base font-bold text-white mb-1 leading-snug">
            {activeDisplayBody.name}
          </h4>
          {activeParentPlanet && (
            <p className="text-[10px] font-mono text-cyan-300/80 mb-1.5">
              Moon of {activeParentPlanet.name}
            </p>
          )}
          {isProjectComet(activeDisplayBody) && (
            <p className="text-[10px] font-mono text-sky-300/80 mb-1.5">
              {activeDisplayBody.cometName} • Comet Orbit
            </p>
          )}
          <p className="text-xs text-slate-300 mb-3 leading-relaxed">
            {activeDisplayBody.tagline}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {activeDisplayBody.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-cyan-300"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-3 border-t border-white/10">
            <button
              type="button"
              onClick={() => onSelectProject(activeDisplayBody)}
              className="flex-1 py-2 px-3 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Full Architecture</span>
            </button>
            {activeDisplayBody.liveUrl && (
              <a
                href={activeDisplayBody.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live app for ${activeDisplayBody.name}`}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-all"
                title="Launch Live App"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {activeDisplayBody.githubUrl && (
              <a
                href={activeDisplayBody.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View GitHub repository for ${activeDisplayBody.name}`}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-slate-300 hover:text-white transition-all"
                title="View GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      )}

      {/* 3D Navigation & Zoom Controls (Bottom Left) */}
      <div className="absolute bottom-5 left-5 right-5 sm:right-auto z-20 flex flex-wrap items-center gap-2">
        {/* Play / Pause Orbit */}
        <button
          type="button"
          onClick={() => {
            playClickSound();
            isPausedRef.current = !isPausedRef.current;
            setIsPaused(isPausedRef.current);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-space-card/90 hover:bg-space-card-hover border border-white/10 text-xs font-mono text-slate-300 backdrop-blur-md transition-all shadow-md"
        >
          {isPaused ? <Play className="w-3.5 h-3.5 text-cyan-400" /> : <Pause className="w-3.5 h-3.5 text-amber-400" />}
          <span>{isPaused ? "Resume" : "Pause"}</span>
        </button>

        {/* Zoom In */}
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label="Zoom in"
          className="p-1.5 rounded-xl bg-space-card/90 hover:bg-space-card-hover border border-white/10 text-slate-300 backdrop-blur-md transition-all shadow-md"
          title="Zoom In (+)"
        >
          <ZoomIn className="w-4 h-4 text-cyan-400" />
        </button>

        {/* Zoom Out */}
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label="Zoom out"
          className="p-1.5 rounded-xl bg-space-card/90 hover:bg-space-card-hover border border-white/10 text-slate-300 backdrop-blur-md transition-all shadow-md"
          title="Zoom Out (-)"
        >
          <ZoomOut className="w-4 h-4 text-violet-400" />
        </button>

        {/* Reset 3D View */}
        <button
          type="button"
          onClick={handleResetView}
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-space-card/90 hover:bg-space-card-hover border border-white/10 text-xs font-mono text-slate-300 backdrop-blur-md transition-all shadow-md"
          title="Reset 3D Angle & Zoom"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset 3D</span>
        </button>

        {/* Fullscreen Planetarium Mode Toggle */}
        <button
          type="button"
          onClick={toggleFullscreen}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border backdrop-blur-md transition-all shadow-md text-xs font-mono ${
            isFullscreen
              ? "bg-cyan-500/25 border-cyan-400/60 text-cyan-200 shadow-[0_0_12px_rgba(56,189,248,0.3)]"
              : "bg-space-card/90 hover:bg-space-card-hover border-white/10 text-slate-300 hover:text-cyan-300"
          }`}
          title={isFullscreen ? "Exit Fullscreen (Esc)" : "Expand to Fullscreen"}
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Exit</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Expand ⛶</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive 3D Instruction Tag (Bottom Right) */}
      <div className="absolute bottom-5 right-5 z-20 hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-space-card/90 border border-white/10 text-[11px] font-mono text-slate-400 backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        <span>Drag to Rotate • Scroll or Pinch to Zoom • Tap a Planet, Moon or Comet</span>
      </div>
    </div>
  );
}
