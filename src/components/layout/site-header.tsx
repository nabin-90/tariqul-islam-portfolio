"use client";

import { useCallback, useRef, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navItems, profile } from "@/data/site";
import { useActiveSection } from "@/hooks/use-active-section";
import { useScrolled } from "@/hooks/use-scrolled";
import { CV_FILE_NAME } from "@/lib/cv";

import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const activeHref = useActiveSection();
  const scrolled = useScrolled(8);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 h-[var(--header-height)] border-b transition-colors duration-200",
        scrolled ? "border-line bg-background shadow-sm" : "border-transparent bg-background",
      )}
    >
      <div className="container-page flex h-full items-center justify-between gap-4">
        <a href="#home" className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-accent font-display text-xs font-bold tracking-tight text-accent"
          >
            TI
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate font-display text-[15px] font-semibold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="hidden truncate text-[11px] uppercase tracking-[0.18em] text-muted sm:block">
              {profile.role}
            </span>
          </span>
          <span className="sr-only">home</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[13px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 hover:text-foreground",
                  isActive ? "text-foreground" : "text-muted",
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 inset-x-0 h-px origin-center bg-accent transition-[opacity,transform] duration-200",
                    isActive ? "scale-x-100 opacity-100" : "scale-x-75 opacity-0",
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          {profile.cvUrl ? (
            <a
              href={profile.cvUrl}
              download={profile.cvDownloadName ?? CV_FILE_NAME}
              className="hidden min-h-11 items-center gap-2 border border-accent bg-accent px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-on-accent transition-[color,background-color,border-color,transform] duration-200 hover:bg-transparent hover:text-accent active:scale-[0.98] sm:inline-flex"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download CV
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="CV will be available when provided"
              aria-label="Download CV — not available yet"
              className="hidden min-h-11 cursor-not-allowed items-center gap-2 border border-line px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted sm:inline-flex"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download CV
            </button>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center border border-line text-foreground transition-colors duration-200 hover:border-accent hover:text-accent active:scale-95 lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <MobileNav
        open={menuOpen}
        onClose={closeMenu}
        activeHref={activeHref}
        returnFocusRef={menuButtonRef}
      />
    </header>
  );
}
