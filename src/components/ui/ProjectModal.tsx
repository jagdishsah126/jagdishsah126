"use client";

import React, { useEffect, useRef } from "react";
import {
  ProjectBody,
  isProjectComet,
  isProjectMoon,
  isProjectPlanet,
} from "../../types";
import { PORTFOLIO_DATA } from "../../data/portfolioData";
import { playClickSound } from "../../utils/audio";
import { X, ExternalLink, Github, Sparkles, CheckCircle2, Layers } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectModalProps {
  project: ProjectBody | null;
  onClose: () => void;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  // Keep the latest onClose without re-running the open/close effect.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // Lock background scroll, move focus into the dialog, trap Tab and restore
  // focus to the trigger when the dialog closes.
  useEffect(() => {
    if (!project) return;

    previouslyFocusedRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      if (!dialog) return;

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      // If focus drifted outside the dialog, pull it back in on the next Tab.
      if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
  }, [project]);

  const handleClose = () => {
    playClickSound();
    onClose();
  };

  const parentPlanet =
    project && isProjectMoon(project)
      ? PORTFOLIO_DATA.planets.find((planet) => planet.id === project.parentPlanetId) ?? null
      : null;

  const relationshipLabel = !project
    ? ""
    : isProjectPlanet(project)
      ? `Solar Orbit #${project.solarIndex}`
      : isProjectMoon(project)
        ? `Moon of ${parentPlanet?.name ?? "Planet"}`
        : isProjectComet(project)
          ? `${project.cometName} • Comet Orbit`
          : "";

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              handleClose();
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto cosmic-glass p-6 md:p-8 z-10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] border border-cyan-400/30 focus:outline-none"
          >
            {/* Close button */}
            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close project details"
              title="Close"
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex flex-wrap items-center gap-2 mb-3 pr-10">
              <span
                style={{ color: project.color }}
                className="text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                {project.codename} • {relationshipLabel}
              </span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-slate-300 whitespace-nowrap">
                {project.status}
              </span>
            </div>

            <h2
              id="project-modal-title"
              className="text-2xl md:text-3xl font-extrabold text-white mb-2 leading-tight break-words"
            >
              {project.name}
            </h2>
            <p
              className={`text-sm md:text-base text-cyan-300 font-mono ${
                isProjectMoon(project) || isProjectComet(project) ? "mb-2" : "mb-6"
              }`}
            >
              {project.tagline}
            </p>
            {isProjectMoon(project) && parentPlanet && (
              <p className="text-[11px] font-mono text-slate-400 mb-6">
                Orbiting parent:{" "}
                <span style={{ color: parentPlanet.color }}>{parentPlanet.name}</span>
              </p>
            )}
            {isProjectComet(project) && (
              <p className="text-[11px] font-mono text-slate-400 mb-6">
                Wandering comet body:{" "}
                <span style={{ color: project.color }}>Halley&apos;s Comet orbit</span>
              </p>
            )}

            {/* Body Description */}
            <div className="mb-6 space-y-2">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider">Overview</h3>
              <p className="text-slate-200 text-sm md:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Highlights */}
            <div className="mb-6">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">
                Key Engineering Highlights
              </h3>
              <ul className="space-y-2">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-8">
              <h3 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Technologies &amp; Architecture
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-mono text-cyan-300 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[180px] py-3 px-5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm transition-all shadow-[0_4px_20px_rgba(56,189,248,0.35)] flex items-center justify-center gap-2"
                >
                  <span>Launch Live Application</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all flex items-center justify-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Repository</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
