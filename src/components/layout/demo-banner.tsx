import { DEMO_NOTICE } from "@/data/demo";

/**
 * Site-wide, always-visible demo notice. Server component; no motion; readable
 * at 320px; contrast-safe in light + dark; `role="note"`.
 */
export function DemoBanner() {
  return (
    <div
      role="region"
      aria-label="Demo portfolio notice"
      className="w-full border-b border-line bg-surface text-foreground"
    >
      <p className="container-page flex min-h-[2.25rem] items-center gap-2 py-1.5 text-center text-[11px] font-semibold uppercase leading-4 tracking-[0.12em] text-muted sm:justify-center">
        <span
          aria-hidden="true"
          className="hidden shrink-0 border border-accent px-1.5 py-0.5 text-accent sm:inline"
        >
          Demo
        </span>
        <span className="min-w-0 flex-1 sm:flex-none">{DEMO_NOTICE}</span>
      </p>
    </div>
  );
}
