import type { CSSProperties } from "react";
import { ArrowRight, Download } from "lucide-react";
import { Portrait } from "@/components/ui/portrait";
import { profile } from "@/data/site";
import { CV_FILE_NAME } from "@/lib/cv";
import { resolveLocalPhotoSrc } from "@/lib/local-assets";

/** CSS-only entrance; content stays visible without JS or with reduced motion. */
function rise(delaySeconds: number): { style: CSSProperties } {
  return {
    style: { "--rise-delay": `${Math.round(delaySeconds * 1000)}ms` } as CSSProperties,
  };
}

export function HeroSection() {
  // Phase 10: local-only profile photo, development only. Never in production;
  // falls back to `profile.image` (null -> neutral portrait placeholder).
  const photoSrc = resolveLocalPhotoSrc() ?? profile.image;
  const cvDownloadName = profile.cvDownloadName ?? CV_FILE_NAME;

  return (
    <section id="home" className="section-anchor relative overflow-hidden border-b border-line">
      <div className="container-page relative grid gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-var(--header-height))] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-16">
        <div className="relative min-w-0">
          <h1 {...rise(0)} className="animate-rise-in text-display text-foreground">
            {profile.name}
          </h1>

          <p
            {...rise(0.12)}
            className="animate-rise-in mt-4 font-display text-xl text-muted sm:text-2xl"
          >
            {profile.role}
          </p>

          {profile.location && (
            <p {...rise(0.15)} className="animate-rise-in mt-2 text-sm text-muted">
              {profile.location}
            </p>
          )}

          <div aria-hidden="true" className="mt-8 h-px w-24 bg-accent" />

          <p
            {...rise(0.18)}
            className="animate-rise-in mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg"
          >
            {profile.heroIntroduction}
          </p>

          <div
            {...rise(0.24)}
            className="animate-rise-in mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#contact"
              className="inline-flex min-h-11 items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-on-accent transition-[color,background-color,border-color,transform] duration-200 hover:bg-transparent hover:text-accent active:scale-[0.98]"
            >
              Contact Me
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>

            {profile.cvUrl ? (
              <a
                href={profile.cvUrl}
                download={cvDownloadName}
                className="inline-flex min-h-11 items-center gap-2 border border-line px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-[color,background-color,border-color,transform] duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download sample CV
              </a>
            ) : (
              <button
                type="button"
                disabled
                title="CV will be available when provided"
                aria-label="Download CV — not available yet"
                className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 border border-line px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted"
              >
                <Download aria-hidden="true" className="h-4 w-4" />
                Download CV
              </button>
            )}
          </div>

          <div
            {...rise(0.3)}
            className="animate-rise-in mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] text-muted"
          >
            <span>Professional portfolio</span>
            <span aria-hidden="true" className="h-px w-8 bg-line" />
            <span>Introduction</span>
          </div>
        </div>

        <div
          {...rise(0.12)}
          className="animate-rise-in relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 hidden border border-line sm:block"
          />
          <Portrait
            src={photoSrc}
            alt={`${profile.name}, ${profile.role}`}
            priority
          />
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-muted">
            <span>{profile.name}</span>
            <span>{profile.role}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
