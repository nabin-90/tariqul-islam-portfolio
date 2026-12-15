"use client";

import Link from "next/link";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="section-anchor section-padding border-b border-line">
      <div className="container-page max-w-2xl" role="alert">
        <h1 className="text-section-title text-foreground">
          We couldn&apos;t load this page
        </h1>
        <div aria-hidden="true" className="mt-6 h-px w-20 bg-accent" />
        <p className="mt-6 max-w-md text-sm leading-6 text-muted">
          An unexpected error occurred. Please try again, or return to the
          homepage.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-on-accent transition-[color,background-color,border-color,transform] duration-200 hover:bg-transparent hover:text-accent active:scale-[0.98]"
          >
            Try again
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 border border-line px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-[color,border-color,transform] duration-200 hover:border-accent hover:text-accent active:scale-[0.98]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
