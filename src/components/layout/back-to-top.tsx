"use client";

import { ArrowUp } from "lucide-react";
import { useReducedMotion, m } from "framer-motion";
import { useScrolled } from "@/hooks/use-scrolled";
import { cn } from "@/lib/utils";

export function BackToTop() {
  const visible = useScrolled(400);
  const reduceMotion = useReducedMotion();

  return (
    <m.button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        })
      }
      aria-label="Back to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      initial={false}
      animate={{
        opacity: visible ? 1 : 0,
        y: visible || reduceMotion ? 0 : 8,
      }}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      transition={{ duration: reduceMotion ? 0 : 0.18 }}
      className={cn(
        "fixed bottom-5 right-5 z-40 inline-flex h-10 w-10 items-center justify-center border border-line bg-surface text-muted transition-colors duration-200 hover:border-accent hover:text-accent",
        !visible && "pointer-events-none",
      )}
    >
      <ArrowUp aria-hidden="true" className="h-4 w-4" />
    </m.button>
  );
}
