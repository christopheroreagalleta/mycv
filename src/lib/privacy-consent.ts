"use client";

export type ConsentChoice = "granted" | "denied";

export const CONSENT_STORAGE_KEY = "cv_privacy_consent_v1";

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return val === "granted" || val === "denied" ? val : null;
  } catch {
    return null;
  }
}

export function applyPrivacyConsent(choice: ConsentChoice): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    // ignore storage errors in restricted contexts
  }

  const w = window as unknown as {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  };
  w.dataLayer = w.dataLayer || [];
  const gtag =
    w.gtag ||
    function (...args: unknown[]) {
      w.dataLayer?.push(args);
    };

  gtag("consent", "update", {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  trackEvent("privacy_consent_update", { consent_choice: choice });
}

export function trackEvent(
  event: string,
  params?: Record<string, unknown>
): void {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...(params ?? {}) });
}
