"use client";

import type { ReactNode } from "react";
import {
  Network,
  Bot,
  Database,
  TrendingUp,
  Compass,
  ArrowRight,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOCUS_TRACKS, type FocusSlug } from "@/lib/focus-tracks";
import { useFocus } from "@/lib/focus-context";

const TRACK_ICONS: Record<FocusSlug, ReactNode> = {
  ontology: <Network className="h-5 w-5" />,
  agents: <Bot className="h-5 w-5" />,
  data: <Database className="h-5 w-5" />,
  quant: <TrendingUp className="h-5 w-5" />,
  consulting: <Compass className="h-5 w-5" />,
};

export function FocusGate({ children }: { children: ReactNode }) {
  const { expanded, selectFocus, selectAll } = useFocus();

  if (expanded) {
    return <div id="focus-content">{children}</div>;
  }

  return (
    <section
      id="focus-selector"
      className="border-t border-white/10 bg-gradient-to-b from-background via-secondary/20 to-background py-14 md:py-20"
    >
      <div className="container max-w-6xl">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Tailor This Portfolio
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl font-headline">
              What are you looking to explore?
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
              Choose a specialization to highlight the most relevant live apps, case studies, and projects — or open the complete portfolio.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => selectAll()}
            className="self-start md:self-auto gap-2 rounded-full border-primary/40 bg-primary/5 px-5 text-sm font-medium text-white hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
          >
            <Layers className="h-4 w-4" />
            Conoce más (All)
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {Object.values(FOCUS_TRACKS).map((track) => (
            <button
              key={track.slug}
              type="button"
              onClick={() => selectFocus(track.slug)}
              className="group relative flex flex-col justify-between rounded-xl border border-white/10 bg-card/50 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/5 hover:shadow-lg hover:shadow-primary/10 cursor-pointer"
            >
              <div>
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  {TRACK_ICONS[track.slug]}
                </div>
                <h3 className="text-base font-semibold text-white group-hover:text-primary transition-colors">
                  {track.label}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                  {track.shortSubtitle}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1 text-xs font-medium text-primary/80 group-hover:text-primary">
                <span>View track</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
