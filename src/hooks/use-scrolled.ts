"use client";

import { useEffect, useState } from "react";

/**
 * True once the window has scrolled past `threshold` pixels.
 * Passive listener, requestAnimationFrame-throttled, no layout reads beyond scrollY.
 */
export function useScrolled(threshold = 0): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame: number | null = null;

    const measure = () => {
      frame = null;
      setScrolled(window.scrollY > threshold);
    };

    const schedule = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [threshold]);

  return scrolled;
}
