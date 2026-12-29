"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { toggleAudio, isAudioEnabled, playClickSound } from "../../utils/audio";
import {
  Sparkles,
  Compass,
  FolderGit2,
  TrendingUp,
  Boxes,
  FileText,
  Radio,
  Volume2,
  VolumeX,
} from "lucide-react";
import { motion } from "framer-motion";

const NAV_ITEMS: {
  id: string;
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "home", href: "/", label: "Home", icon: Sparkles },
  { id: "journey", href: "/about/", label: "Journey", icon: Compass },
  { id: "projects", href: "/projects/", label: "Projects", icon: FolderGit2 },
  { id: "nepse", href: "/nepse/", label: "NEPSE", icon: TrendingUp },
  { id: "spaces", href: "/spaces/", label: "Spaces", icon: Boxes },
  { id: "cv", href: "/cv/", label: "CV", icon: FileText },
  { id: "contact", href: "/contact/", label: "Transmit", icon: Radio },
];

function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  const normalise = (p: string) => (p.endsWith("/") ? p.slice(0, -1) : p);
  return normalise(pathname) === normalise(href);
}

export default function GlassDock() {
  const pathname = usePathname();
  const [audioOn, setAudioOn] = useState(true);

  useEffect(() => {
    setAudioOn(isAudioEnabled());
  }, []);

  const handleAudioToggle = () => {
    const next = toggleAudio();
    setAudioOn(next);
  };

  return (
    <nav
      aria-label="Cosmic Dock Navigation"
      className="no-print dock-container fixed bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 w-auto max-w-[calc(100vw-0.75rem)]"
    >
      <div className="flex items-center gap-0.5 sm:gap-1 md:gap-1.5 p-1.5 md:p-2 rounded-2xl bg-space-card/85 backdrop-blur-xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.7)]">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActivePath(pathname, item.href);

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              title={item.label}
              onClick={() => {
                if (!active) playClickSound();
              }}
              className={`relative isolate shrink-0 whitespace-nowrap px-1.5 sm:px-2.5 md:px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 flex items-center justify-center gap-1.5 ${
                active
                  ? "text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              }`}
            >
              {active && (
                <motion.div
                  layoutId="activeDockTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-cyan-500/20 border border-cyan-400/40 -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className={`w-4 h-4 shrink-0 ${active ? "text-cyan-300 scale-110" : ""}`} />
              <span className="hidden lg:inline font-mono text-[11px]">{item.label}</span>
            </Link>
          );
        })}

        {/* Divider */}
        <div className="w-[1px] h-5 bg-white/10 mx-0.5 shrink-0" />

        {/* Audio Mute/Unmute Toggle */}
        <button
          type="button"
          onClick={handleAudioToggle}
          aria-label="Toggle cosmic audio"
          aria-pressed={audioOn}
          title={audioOn ? "Mute Cosmic Audio" : "Enable Cosmic Audio"}
          className={`shrink-0 p-2 rounded-xl text-xs transition-all ${
            audioOn
              ? "text-cyan-300 hover:bg-cyan-500/10"
              : "text-slate-400 hover:text-slate-300 hover:bg-white/5"
          }`}
        >
          {audioOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>
    </nav>
  );
}
