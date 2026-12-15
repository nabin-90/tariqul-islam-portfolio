"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useReducedMotion, m } from "framer-motion";
import { navItems } from "@/data/site";
import { cn } from "@/lib/utils";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  activeHref: string;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}

export function MobileNav({
  open,
  onClose,
  activeHref,
  returnFocusRef,
}: MobileNavProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = () => {
      if (mediaQuery.matches) onClose();
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, [onClose]);

  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const frame = requestAnimationFrame(() => firstLinkRef.current?.focus());
      return () => cancelAnimationFrame(frame);
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const trigger = returnFocusRef.current;
      if (trigger && window.getComputedStyle(trigger).display !== "none") {
        trigger.focus();
      }
    }
  }, [open, returnFocusRef]);

  return (
    <m.div
      id="mobile-navigation"
      inert={!open}
      aria-hidden={!open}
      initial={false}
      animate={{
        opacity: open ? 1 : 0,
        height: open ? "auto" : 0,
      }}
      transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
      className="absolute inset-x-0 top-full z-40 overflow-hidden border-b border-line bg-background lg:hidden"
    >
      <nav
        aria-label="Mobile navigation"
        className="container-page max-h-[calc(100dvh-var(--header-height))] overflow-y-auto py-3"
      >
        <ul className="divide-y divide-line">
          {navItems.map((item, index) => {
            const isActive = activeHref === item.href;

            return (
              <li key={item.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "flex items-center justify-between gap-4 py-4 font-display text-lg transition-colors duration-200",
                    isActive ? "text-accent" : "text-foreground hover:text-accent",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="text-[11px] tracking-[0.2em] text-muted"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </m.div>
  );
}
