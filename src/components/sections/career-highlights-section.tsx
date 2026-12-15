import { careerHighlights, highlightsCopy } from "@/data/highlights";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function CareerHighlightsSection() {
  if (careerHighlights.length === 0) return null;

  const metrics = careerHighlights.filter((item) => item.kind === "metric");
  const milestones = careerHighlights.filter((item) => item.kind === "milestone");

  return (
    <section
      id="highlights"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={highlightsCopy} sample />

        {metrics.length > 0 && (
          <Reveal delay={0.08}>
            <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {metrics.map((item, index) => (
                <div
                  key={`${item.label}-${index}`}
                  className="bg-surface p-6 transition-colors duration-200 hover:bg-background sm:p-8"
                >
                  <p className="font-display text-4xl tracking-tight text-accent">
                    {item.value}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.14em] text-muted">
                    {item.label}
                  </p>
                  {item.description && (
                    <p className="mt-3 text-sm leading-6 text-foreground">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {milestones.length > 0 && (
          <Reveal delay={0.12}>
            <ol className="mt-10 border-l border-line pl-6">
              {milestones.map((item, index) => (
                <li key={`${item.label}-${index}`} className="relative pb-7 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[1.56rem] top-2 h-2 w-2 bg-accent"
                  />
                  <p className="font-display text-lg text-foreground">{item.label}</p>
                  {item.description && (
                    <p className="mt-2 text-sm leading-6 text-muted">
                      {item.description}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        )}
      </div>
    </section>
  );
}
