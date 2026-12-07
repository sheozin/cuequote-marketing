"use client";

import { useEffect } from "react";

// A visitor who arrives from an ad and browses before signing up keeps the ad's
// tags on the sign-up link, so the sign-up is counted for the right source.
// Memory only, no cookie or browser storage: nothing here needs consent.
let arrival: [string, string][] = [];

export default function AdAttribution() {
  useEffect(() => {
    const tags = [...new URLSearchParams(window.location.search)].filter(([k]) => k.startsWith("utm_") || k === "fbclid");
    if (tags.length) arrival = tags;

    const tag = (e: Event) => {
      const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href^="https://app.cuequote.com/signup"]');
      if (!a || !arrival.length) return;
      const url = new URL(a.href);
      // Arrival utm tags replace the link's own as a set, never mixed with them.
      if (arrival.some(([k]) => k.startsWith("utm_"))) for (const k of [...url.searchParams.keys()]) if (k.startsWith("utm_")) url.searchParams.delete(k);
      for (const [k, v] of arrival) url.searchParams.set(k, v);
      a.href = url.toString();
    };
    document.addEventListener("pointerdown", tag, true);
    document.addEventListener("click", tag, true);
    return () => {
      document.removeEventListener("pointerdown", tag, true);
      document.removeEventListener("click", tag, true);
    };
  }, []);
  return null;
}
