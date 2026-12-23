'use client';

import { useState } from "react";
import { ExternalLink, Rocket, CreditCard, Globe, LayoutDashboard } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type FocusSlug, resolveFocusTrack } from "@/lib/focus-tracks";
import { useFocus } from "@/lib/focus-context";
import { trackEvent } from "@/lib/privacy-consent";
import { PORTFOLIO_DATA } from "@/lib/data";
import type { LiveDeployedProduct } from "@/lib/types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselIndicators,
} from "@/components/ui/carousel";

export function LiveDeployedSection({ initialFocus = null }: { initialFocus?: FocusSlug | null }) {
  const { activeSlug } = useFocus();
  const [showAll, setShowAll] = useState(false);

  const products: LiveDeployedProduct[] = PORTFOLIO_DATA.live_deployed_products ?? [];
  if (products.length === 0) return null;

  const activeTrack = activeSlug ? resolveFocusTrack(activeSlug) : null;
  const visibleProducts =
    activeTrack && !showAll
      ? activeTrack.liveProductIds
          .map((id) => products.find((p) => p.id === id))
          .filter((p): p is LiveDeployedProduct => Boolean(p))
      : products;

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
              {showAll ? `Filter: ${activeTrack.label}` : `Show all (${products.length})`}
            </Button>
          )}
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: visibleProducts.length > 2,
          }}
          className="w-full"
        >
          <CarouselContent>
            {visibleProducts.map((item) => (
              <CarouselItem key={item.id} className="md:basis-1/2">
                <div className="p-1 h-full">
                  <Card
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
                        <a
                          href={item.primaryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackEvent("live_product_click", { product: item.title, link_type: "primary", url: item.primaryUrl })}
                        >
                          {item.primaryLabel}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                      {item.secondaryUrl && item.secondaryLabel && (
                        <Button asChild size="sm" variant="outline" className="gap-2">
                          <a
                            href={item.secondaryUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => trackEvent("live_product_click", { product: item.title, link_type: "secondary", url: item.secondaryUrl })}
                          >
                            <LayoutDashboard className="h-3.5 w-3.5" />
                            {item.secondaryLabel}
                          </a>
                        </Button>
                      )}
                    </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:inline-flex" />
          <CarouselNext className="absolute right-[-1.5rem] top-1/2 -translate-y-1/2 hidden md:inline-flex" />
          <CarouselIndicators />
        </Carousel>
      </div>
    </section>
  );
}
