"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  type FocusSlug,
  resolveFocusTrack,
  getFocusSlugFromWindow,
  isFocusExpandedFromWindow,
} from "@/lib/focus-tracks";

export type ActiveFocus = FocusSlug | "all" | null;

type FocusContextValue = {
  focus: ActiveFocus;
  activeSlug: FocusSlug | null;
  expanded: boolean;
  selectFocus: (slug: FocusSlug) => void;
  selectAll: () => void;
  resetFocus: () => void;
};

const FocusContext = createContext<FocusContextValue>({
  focus: null,
  activeSlug: null,
  expanded: false,
  selectFocus: () => {},
  selectAll: () => {},
  resetFocus: () => {},
});

export function FocusProvider({
  children,
  initialFocus = null,
  defaultExpanded = false,
}: {
  children: React.ReactNode;
  initialFocus?: ActiveFocus;
  defaultExpanded?: boolean;
}) {
  const [focus, setFocus] = useState<ActiveFocus>(initialFocus);
  const [expanded, setExpanded] = useState<boolean>(
    defaultExpanded || initialFocus !== null
  );

  useEffect(() => {
    if (initialFocus !== null) return;
    const fromUrl = getFocusSlugFromWindow();
    if (fromUrl) {
      setFocus(fromUrl);
      setExpanded(true);
      return;
    }
    if (isFocusExpandedFromWindow()) {
      setFocus("all");
      setExpanded(true);
      return;
    }
    if (typeof window !== "undefined" && window.location.hash) {
      const hashId = window.location.hash.replace(/^#/, "");
      if (hashId && hashId !== "hero" && hashId !== "focus-selector") {
        setFocus("all");
        setExpanded(true);
        setTimeout(() => {
          const el = document.getElementById(hashId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 120);
      }
    }
  }, [initialFocus]);

  const updateUrl = (next: FocusSlug | "all") => {
    if (typeof window === "undefined") return;
    const path = window.location.pathname;
    if (path.startsWith("/focus/")) {
      window.history.replaceState(null, "", `/focus/${next}`);
    } else {
      window.history.replaceState(null, "", `/?focus=${next}`);
    }
  };

  const selectFocus = (slug: FocusSlug) => {
    setFocus(slug);
    setExpanded(true);
    updateUrl(slug);
  };

  const selectAll = () => {
    setFocus("all");
    setExpanded(true);
    updateUrl("all");
  };

  const resetFocus = () => {
    setFocus(null);
    setExpanded(false);
    if (typeof window !== "undefined") {
      if (window.location.pathname === "/") {
        window.history.replaceState(null, "", "/");
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeSlug: FocusSlug | null =
    focus && focus !== "all" ? (resolveFocusTrack(focus)?.slug ?? null) : null;

  return (
    <FocusContext.Provider
      value={{ focus, activeSlug, expanded, selectFocus, selectAll, resetFocus }}
    >
      {children}
    </FocusContext.Provider>
  );
}

export function useFocus() {
  return useContext(FocusContext);
}
