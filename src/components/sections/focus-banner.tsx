"use client";
import Link from "next/link";
import { Sparkles, Layers } from "lucide-react";
import { FOCUS_TRACKS, type FocusSlug, resolveFocusTrack, getFocusSlugFromWindow } from "@/lib/focus-tracks";
import { useEffect, useState } from "react";

type FocusBannerProps = {
  initialFocus?: FocusSlug | "all" | null;
};

export function FocusBanner({ initialFocus = null }: FocusBannerProps) {
  const [activeSlug, setActiveSlug] = useState<FocusSlug | "all" | null>(initialFocus);

  useEffect(() => {
    if (!initialFocus) {
      const fromUrl = getFocusSlugFromWindow();
      if (fromUrl) {
        setActiveSlug(fromUrl);
      } else if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        const raw = (params.get("focus") || params.get("stack") || params.get("track") || "").trim().toLowerCase();
        if (raw === "all") setActiveSlug("all");
      }
    }
  }, [initialFocus]);

  const activeTrack = activeSlug && activeSlug !== "all" ? resolveFocusTrack(activeSlug) : null;

  return (
    <section className="border-y border-border/50 bg-secondary/40 py-4">
      <div className="container flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span>
            {activeTrack
              ? `Tailored view: ${activeTrack.label}`
              : activeSlug === "all"
                ? "Viewing: Complete Portfolio (All)"
                : "Choose a focus to explore (or Conoce más):"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {Object.values(FOCUS_TRACKS).map((track) => {
            const isActive = activeSlug === track.slug;
            return (
              <Link
                key={track.slug}
                href={`/focus/${track.slug}`}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background/60 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {track.label}
              </Link>
            );
          })}
          <Link
            href="/focus/all"
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
              activeSlug === "all"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background/60 text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            }`}
          >
            <Layers className="h-3 w-3" />
            Conoce más (All)
          </Link>
        </div>
      </div>
    </section>
  );
}
