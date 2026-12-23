'use client';

import { useEffect, useState } from "react";
import { ExternalLink, Rocket, CreditCard, Globe, LayoutDashboard } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type FocusSlug, resolveFocusTrack, getFocusSlugFromWindow } from "@/lib/focus-tracks";

type DeployedItem = {
  id: string;
  name: string;
  badge: string;
  isCommercial?: boolean;
  description: string;
  primaryLabel: string;
  primaryUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
  tags: string[];
};

const DEPLOYED_PRODUCTS: DeployedItem[] = [
  {
    id: "lau-quant-engine",
    name: "LAU Quant Engine",
    badge: "Commercial SaaS · Live",
    isCommercial: true,
    description:
      "Quantitative Wealth OS & MCP Server: Markowitz optimization, Defense/Attack correlation roles, Monte Carlo inflation-adjusted simulations, Z-Score/RSI buy signals, Mexican Wealth & Tax Planner (PPR + Mortgage), integrated AI Chat, PWA + QR login, and self-hosted local deployment.",
    primaryLabel: "Open Live App",
    primaryUrl: "https://lau-quant-engine.com",
    secondaryLabel: "Dashboard",
    secondaryUrl: "https://lau-quant-engine.com/dashboard",
    tags: ["Stripe SaaS", "Cloud Run + Firebase", "FastMCP", "Local Engine"],
  },
  {
    id: "gamedeck-hub",
    name: "MyGameDeck & NFC Cards",
    badge: "Phygital Product · Live",
    isCommercial: true,
    description:
      "Collectible NTAG215 NFC gaming card system & PWA backed by a Medallion gaming telemetry pipeline analyzing 14 years of Xbox completion behavior.",
    primaryLabel: "Launch App",
    primaryUrl: "https://mygamedeck.com/",
    secondaryLabel: "Order NFC Cards",
    secondaryUrl: "https://mygamedeck.com/landing/",
    tags: ["PWA", "NTAG215 NFC", "Medallion Pipeline"],
  },
  {
    id: "consultor-ia",
    name: "Consultor-IA Platform",
    badge: "Consulting & AI · Live",
    description:
      "Enterprise AI strategy, ontology architecture, and applied GenAI initiatives portal for organizations across Latin America.",
    primaryLabel: "Visit Site",
    primaryUrl: "https://consultor-ia.tech",
    secondaryLabel: "Initiatives",
    secondaryUrl: "https://consultor-ia.tech/iniciativas/",
    tags: ["AI Architecture", "Enterprise GenAI"],
  },
  {
    id: "suanpan-abacus",
    name: "Suanpan 2/5 Linear Algebra",
    badge: "Interactive App · Live",
    description:
      "Interactive Chinese abacus simulator that teaches step-by-step linear equation solving using analog computing methods.",
    primaryLabel: "Launch Simulator",
    primaryUrl: "https://christopheroreagalleta.github.io/Algebra-lineal-abaco/",
    tags: ["TypeScript", "React", "Linear Algebra"],
  },
];

export function LiveDeployedSection({ initialFocus = null }: { initialFocus?: FocusSlug | null }) {
  const [focusSlug, setFocusSlug] = useState<FocusSlug | null>(initialFocus);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!initialFocus) {
      setFocusSlug(getFocusSlugFromWindow());
    }
  }, [initialFocus]);

  const activeTrack = focusSlug ? resolveFocusTrack(focusSlug) : null;
  const visibleProducts =
    activeTrack && !showAll
      ? activeTrack.liveProductIds
          .map((id) => DEPLOYED_PRODUCTS.find((p) => p.id === id))
          .filter((p): p is DeployedItem => Boolean(p))
      : DEPLOYED_PRODUCTS;

  return (
    <section id="live-products" className="py-12 md:py-20 border-b border-border/50 bg-background">
      <div className="container">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Rocket className="h-3.5 w-3.5" />
              <span>
                {activeTrack ? `Deployed · ${activeTrack.label}` : "Deployed & Ready to Use"}
              </span>
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">
              Live Products &amp; Deployed Apps
            </h2>
            <p className="mt-2 max-w-[700px] text-muted-foreground md:text-lg">
              Direct access to production web apps, commercial SaaS platforms, and interactive tools currently live.
            </p>
          </div>
          {activeTrack && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setShowAll((prev) => !prev)}
              className="self-start md:self-auto"
            >
              {showAll ? `Filter: ${activeTrack.label}` : `Show all (${DEPLOYED_PRODUCTS.length})`}
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleProducts.map((item) => (
            <Card
              key={item.id}
              className={`flex h-full flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                item.isCommercial
                  ? "border-primary/40 bg-card shadow-md shadow-primary/5"
                  : "border-border/70 bg-card/80"
              }`}
            >
              <CardHeader className="pb-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <Badge
                    variant={item.isCommercial ? "default" : "secondary"}
                    className="gap-1.5 text-xs"
                  >
                    {item.isCommercial ? (
                      <CreditCard className="h-3 w-3" />
                    ) : (
                      <Globe className="h-3 w-3" />
                    )}
                    {item.badge}
                  </Badge>
                </div>
                <CardTitle className="text-2xl">{item.name}</CardTitle>
                <CardDescription className="pt-1 text-sm leading-relaxed">
                  {item.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pb-4">
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs font-normal">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="mt-auto flex flex-wrap gap-3 pt-2">
                <Button asChild size="sm" className="gap-2">
                  <a href={item.primaryUrl} target="_blank" rel="noopener noreferrer">
                    {item.primaryLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
                {item.secondaryUrl && item.secondaryLabel && (
                  <Button asChild size="sm" variant="outline" className="gap-2">
                    <a href={item.secondaryUrl} target="_blank" rel="noopener noreferrer">
                      <LayoutDashboard className="h-3.5 w-3.5" />
                      {item.secondaryLabel}
                    </a>
                  </Button>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
