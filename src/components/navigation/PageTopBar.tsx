import React from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

interface PageTopBarProps {
  /** Where the back button leads. Defaults to the hub. */
  backHref?: string;
  backLabel?: string;
  /** Domain-relative path shown on wider screens. */
  path?: string;
  /** Accent class for the sparkle icon and path hint. */
  accentClass?: string;
  /** Hide the whole bar when printing (used by the CV page). */
  noPrint?: boolean;
  maxWidthClass?: string;
  children?: React.ReactNode;
}

/**
 * Consistent page header used by every sub-page: a back link, any optional
 * action, and a quiet domain breadcrumb that collapses on small screens.
 */
export default function PageTopBar({
  backHref = "/",
  backLabel = "Return to Jagdish Universe Hub",
  path,
  accentClass = "text-cyan-400",
  noPrint = false,
  maxWidthClass = "max-w-4xl",
  children,
}: PageTopBarProps) {
  return (
    <div
      className={`${noPrint ? "no-print " : ""}w-full ${maxWidthClass} px-4 mb-4 flex flex-wrap items-center justify-between gap-2`}
    >
      <Link
        href={backHref}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-cyan-300 transition-all group shadow-sm"
      >
        <ArrowLeft className="w-3.5 h-3.5 shrink-0 group-hover:-translate-x-1 transition-transform" />
        <span>{backLabel}</span>
      </Link>

      <div className="flex items-center gap-3 min-w-0">
        {children}
        {path && (
          <span className="hidden sm:flex items-center gap-1.5 text-[11px] font-mono text-slate-400 truncate">
            <Sparkles className={`w-3.5 h-3.5 shrink-0 ${accentClass}`} />
            <span>{path}</span>
          </span>
        )}
      </div>
    </div>
  );
}
