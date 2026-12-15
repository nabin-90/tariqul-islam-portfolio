"use client";

import { useEffect, useState } from "react";
import { navItems } from "@/data/site";

export function useActiveSection(): string {
  const [activeHref, setActiveHref] = useState(navItems[0]?.href ?? "");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    // Track every observed section's current intersection state. The observer
    // callback only delivers *changed* entries, so we keep a running map and
    // recompute the best candidate on each tick.
    const intersecting = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).id;
          if (entry.isIntersecting) {
            intersecting.set(id, entry.intersectionRatio);
          } else {
            intersecting.delete(id);
          }
        }

        if (intersecting.size === 0) return;

        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of intersecting) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) setActiveHref(`#${bestId}`);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeHref;
}
