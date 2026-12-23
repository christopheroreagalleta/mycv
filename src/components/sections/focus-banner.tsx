"use client";

import { useState } from "react";
import { Sparkles, Layers, Check, Link2 } from "lucide-react";
import { FOCUS_TRACKS, type FocusSlug, resolveFocusTrack } from "@/lib/focus-tracks";
import { useFocus } from "@/lib/focus-context";

type FocusBannerProps = {
  initialFocus?: FocusSlug | "all" | null;
};

export function FocusBanner({ initialFocus = null }: FocusBannerProps) {
  const { focus, activeSlug, expanded, selectFocus, selectAll } = useFocus();
  const [copied, setCopied] = useState(false);

  const effectiveFocus = focus ?? initialFocus;
  const effectiveSlug = activeSlug ?? (initialFocus && initialFocus !== "all" ? initialFocus : null);
  const activeTrack = effectiveSlug ? resolveFocusTrack(effectiveSlug) : null;

  if (!expanded && !initialFocus) {
    return null;
  }

  const handleCopyShareLink = () => {
    if (typeof window === "undefined") return;
    const suffix = effectiveSlug ?? "all";
    const shareUrl = `${window.location.origin}/focus/${suffix}`;
    navigator.clipboard?.writeText(shareUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <section
      aria-label="Portfolio focus switcher"
      className="sticky top-0 z-30 border-y border-white/10 bg-background/85 backdrop-blur-md py-3"
    >
      <div className="container flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
          <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
          <span>
            {activeTrack
              ? `Tailored: ${activeTrack.label}`
              : effectiveFocus === "all"
                ? "Complete Portfolio (All)"
                : "Select a focus:"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {Object.values(FOCUS_TRACKS).map((track) => {
            const isActive = effectiveSlug === track.slug;
            return (
              <button
                key={track.slug}
                type="button"
                onClick={() => selectFocus(track.slug)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-all border cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                    : "bg-secondary/50 text-muted-foreground border-white/10 hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {track.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => selectAll()}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-all border cursor-pointer ${
              effectiveFocus === "all"
                ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                : "bg-secondary/50 text-muted-foreground border-white/10 hover:border-primary/50 hover:text-foreground"
            }`}
          >
            <Layers className="h-3 w-3" />
            All
          </button>
          <button
            type="button"
            onClick={handleCopyShareLink}
            title="Copy shareable link for this view"
            className="ml-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium text-muted-foreground border border-white/10 bg-background/60 hover:border-primary/40 hover:text-foreground transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3 w-3" />
                <span className="hidden sm:inline">Share</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
