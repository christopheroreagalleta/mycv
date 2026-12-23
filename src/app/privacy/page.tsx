"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PORTFOLIO_DATA } from "@/lib/data";
import {
  applyPrivacyConsent,
  getStoredConsent,
  type ConsentChoice,
} from "@/lib/privacy-consent";

export default function PrivacyPage() {
  const { name, contact } = PORTFOLIO_DATA.profile;
  const [consent, setConsent] = useState<ConsentChoice | null>(null);

  useEffect(() => {
    setConsent(getStoredConsent());
  }, []);

  const updateChoice = (choice: ConsentChoice) => {
    applyPrivacyConsent(choice);
    setConsent(choice);
  };

  return (
    <div className="min-h-screen bg-background py-14 md:py-20">
      <div className="container max-w-3xl space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>
          <div className="mt-6 flex items-center gap-3">
            <div className="rounded-xl border border-primary/25 bg-primary/10 p-2.5 text-primary">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white font-headline">
                Privacy &amp; Analytics Notice
              </h1>
              <p className="text-sm text-muted-foreground">
                Last updated: December 23, 2026 · {name}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-secondary/20 p-6 space-y-3">
          <h2 className="text-lg font-semibold text-white">Your Analytics Preference</h2>
          <p className="text-sm text-muted-foreground">
            Current status:{" "}
            <span className="font-semibold text-white">
              {consent === "granted"
                ? "Analytics Enabled"
                : consent === "denied"
                  ? "Essential Only (Analytics Disabled)"
                  : "Not set yet"}
            </span>
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              type="button"
              size="sm"
              variant={consent === "granted" ? "default" : "outline"}
              onClick={() => updateChoice("granted")}
              className="cursor-pointer"
            >
              Allow Analytics
            </Button>
            <Button
              type="button"
              size="sm"
              variant={consent === "denied" ? "default" : "outline"}
              onClick={() => updateChoice("denied")}
              className="cursor-pointer"
            >
              Essential Only (Opt-Out)
            </Button>
          </div>
        </div>

        <section className="space-y-6 text-sm leading-relaxed text-slate-300">
          <div>
            <h2 className="text-lg font-semibold text-white mb-2">1. Who Operates This Site</h2>
            <p>
              This personal portfolio and curriculum vitae (<code>christopheroreagalleta.is-a.dev</code>) is operated by{" "}
              <strong>{name}</strong> as a static informational website.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-2">2. Information Collected</h2>
            <p>
              This site does not collect forms, passwords, payment details, or user accounts. When you visit, the following technical telemetry may be processed:
            </p>
            <ul className="mt-2 list-disc pl-5 space-y-1 text-muted-foreground">
              <li>
                <strong>Google Analytics 4 (G-DV2M2H4CG3) &amp; Google Tag Manager (GTM-5FQTSLCW):</strong> aggregate usage statistics such as page views, referral source, device/browser category, approximate region, and focus-track interactions.
              </li>
              <li>
                <strong>Local Browser Storage:</strong> your privacy consent choice (<code>cv_privacy_consent_v1</code>) and basic UI state.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-2">3. Purpose &amp; Third Parties</h2>
            <p>
              Telemetry is used solely to understand which projects, case studies, and specialization tracks visitors find useful. No personal data is sold, rented, or used for targeted advertising. Analytics processing is subject to{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                Google&apos;s Privacy Policy
              </a>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-2">4. External Links</h2>
            <p>
              This portfolio links to external platforms and deployed applications (such as GitHub, LinkedIn, Medium, Hugging Face, LAU Quant Engine, and MyGameDeck), each governed by its own privacy notice.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white mb-2">5. Contact</h2>
            <p>
              For any privacy question or request, you can reach out directly via{" "}
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                LinkedIn
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
