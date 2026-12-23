"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { applyPrivacyConsent, getStoredConsent } from "@/lib/privacy-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    if (!stored) {
      setVisible(true);
    } else {
      applyPrivacyConsent(stored);
    }
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: "granted" | "denied") => {
    applyPrivacyConsent(choice);
    setVisible(false);
  };

  return (
    <aside
      aria-label="Privacy and analytics notice"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-50 rounded-2xl border border-white/15 bg-background/95 backdrop-blur-md p-4 shadow-2xl shadow-black/50"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-lg border border-primary/25 bg-primary/10 p-2 text-primary shrink-0">
          <ShieldCheck className="h-4 w-4" />
        </div>
        <div className="flex-1 text-xs leading-relaxed text-muted-foreground">
          <p className="font-semibold text-white">Privacy &amp; Analytics</p>
          <p className="mt-1">
            This portfolio uses Google Analytics (GA4) and Google Tag Manager to understand aggregate traffic and improve content. No ads, no personal data sales.{" "}
            <Link href="/privacy" className="text-primary underline underline-offset-2 hover:text-primary/80">
              Privacy Notice
            </Link>
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              size="sm"
              className="h-7 rounded-lg px-3 text-xs cursor-pointer"
              onClick={() => handleChoice("granted")}
            >
              Accept Analytics
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="h-7 rounded-lg px-3 text-xs cursor-pointer"
              onClick={() => handleChoice("denied")}
            >
              Essential Only
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
