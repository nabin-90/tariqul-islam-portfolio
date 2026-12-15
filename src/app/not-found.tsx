import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section-anchor section-padding border-b border-line">
      <div className="container-page max-w-2xl">
        <h1 className="text-section-title text-foreground">Page not found</h1>
        <div aria-hidden="true" className="mt-6 h-px w-20 bg-accent" />
        <p className="mt-6 max-w-md text-sm leading-6 text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex min-h-11 items-center gap-2 border border-accent bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-on-accent transition-[color,background-color,border-color,transform] duration-200 hover:bg-transparent hover:text-accent active:scale-[0.98]"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
