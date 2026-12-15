import { ArrowUpRight } from "lucide-react";
import { creativeWorks, creativeWorksCopy } from "@/data/creative-works";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function CreativeWorksSection() {
  return (
    <section
      id="creative-works"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={creativeWorksCopy} />

        <Reveal delay={0.08}>
          <article className="mt-12 border border-line bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
              {creativeWorks.heading}
            </h3>
            <p className="mt-1 text-sm text-accent">{creativeWorks.period}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
              {creativeWorks.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href={creativeWorks.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent transition-colors hover:text-foreground"
            >
              {creativeWorks.linkLabel}
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
