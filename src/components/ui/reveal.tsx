"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  /** Seconds to delay the reveal once the element scrolls into view. */
  delay?: number;
  className?: string;
}

/**
 * Subtle scroll-reveal.
 *
 * - Server renders fully visible content (no `data-reveal` attribute).
 * - Only after hydration, on devices that allow motion, is the element hidden
 *   (`data-reveal="pending"`, set imperatively on our own node) and then
 *   revealed (`data-reveal="visible"`) once it scrolls into view.
 * - If JavaScript is disabled, hydration fails, `IntersectionObserver` is
 *   unavailable, or `prefers-reduced-motion` is set, content stays visible.
 * - Only `opacity` and `transform` are animated; nothing shifts layout.
 * - Uses `IntersectionObserver`, not scroll handlers; no React re-renders.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return; // remain visible
    if (typeof IntersectionObserver === "undefined") return;

    element.dataset.reveal = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            element.dataset.reveal = "visible";
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  const style = { "--reveal-delay": `${Math.round(delay * 1000)}ms` } as CSSProperties;

  return (
    <div ref={ref} className={cn("reveal", className)} style={style}>
      {children}
    </div>
  );
}
