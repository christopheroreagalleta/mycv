"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isFocusExpandedFromWindow } from "@/lib/focus-tracks";

export function FocusGate({ children }: { children: React.ReactNode }) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (isFocusExpandedFromWindow()) {
      setExpanded(true);
    }
  }, []);

  if (expanded) {
    return <>{children}</>;
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container max-w-2xl text-center">
        <div className="rounded-2xl border border-primary/25 bg-secondary/30 p-8 md:p-10 shadow-lg shadow-primary/5">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Portfolio</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl font-headline">
            Select a focus track above to tailor this CV
          </h2>
          <p className="mt-3 text-sm md:text-base text-muted-foreground">
            Pick an area like <strong>Ontology &amp; Graphs</strong>, <strong>AI Agents &amp; MCP</strong>, or{" "}
            <strong>Quant &amp; Fintech</strong> — or open the complete portfolio in <strong>All</strong> mode.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="gap-2 rounded-xl px-7"
              onClick={() => setExpanded(true)}
            >
              Conoce más (All)
              <ArrowDown className="h-4 w-4" />
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-xl px-6">
              <Link href="/focus/all">Abrir enlace completo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
