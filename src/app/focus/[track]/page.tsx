import type { Metadata } from "next";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingNav } from "@/components/layout/floating-nav";
import { Hero } from "@/components/sections/hero";
import { FocusBanner } from "@/components/sections/focus-banner";
import { LiveDeployedSection } from "@/components/sections/live-deployed";
import { ExecutiveSummary } from "@/components/sections/executive-summary";
import { CaseStudiesSection } from "@/components/sections/case-studies-section";
import { TechnicalArsenal } from "@/components/sections/TechnicalArsenal";
import { ProjectsGrid } from "@/components/sections/projects-grid";
import { Experience } from "@/components/sections/experience";
import { Consulting } from "@/components/sections/consulting";
import { Education } from "@/components/sections/education";
import { Certifications } from "@/components/sections/certifications";
import { Awards } from "@/components/sections/awards";
import { CommunityLeadership } from "@/components/sections/community-leadership";
import { BeyondTheCode } from "@/components/sections/beyond-the-code";
import { FOCUS_TRACKS, type FocusSlug, resolveFocusTrack } from "@/lib/focus-tracks";
import { FocusProvider } from "@/lib/focus-context";

export function generateStaticParams() {
  return [...Object.keys(FOCUS_TRACKS), "all"].map((track) => ({ track }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ track: string }>;
}): Promise<Metadata> {
  const { track } = await params;
  if (track === "all") {
    return { title: "Christopher Orea — Full Portfolio (All)" };
  }
  const resolved = resolveFocusTrack(track);
  return {
    title: resolved
      ? `Christopher Orea — ${resolved.label}`
      : "Christopher Orea — Portfolio",
    description: resolved?.tagline,
  };
}

export default async function FocusTrackPage({
  params,
}: {
  params: Promise<{ track: string }>;
}) {
  const { track } = await params;
  const resolved = track === "all" ? null : resolveFocusTrack(track);
  const slug: FocusSlug | null = resolved ? resolved.slug : null;
  const bannerFocus: FocusSlug | "all" | null = track === "all" ? "all" : slug;

  return (
    <FocusProvider initialFocus={bannerFocus} defaultExpanded>
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1">
          <Hero initialFocus={slug} />
          <FocusBanner initialFocus={bannerFocus} />
          <LiveDeployedSection initialFocus={slug} />
          <ExecutiveSummary />
          <CaseStudiesSection initialFocus={slug} />
          <TechnicalArsenal initialFocus={slug} />
          <ProjectsGrid initialFocus={slug} />
          <Experience />
          <Consulting />
          <Education />
          <Certifications />
          <Awards />
          <CommunityLeadership />
          <BeyondTheCode />
        </main>
        <Footer />
        <FloatingNav />
      </div>
    </FocusProvider>
  );
}
