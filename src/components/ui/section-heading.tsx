import { Reveal } from "@/components/ui/reveal";
import { DEMO_SAMPLE_LABEL } from "@/data/demo";
import type { SectionCopy } from "@/types/site";

interface SectionHeadingProps {
  copy: SectionCopy;
  sample?: boolean;
}

export function SectionHeading({ copy, sample = false }: SectionHeadingProps) {
  return (
    <Reveal>
      <h2 className="text-section-title text-foreground">{copy.title}</h2>
      <div aria-hidden="true" className="mt-6 h-px w-20 bg-accent" />
      <p className="mt-6 max-w-xl text-sm leading-6 text-muted">{copy.intro}</p>
      {sample && (
        <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">
          {DEMO_SAMPLE_LABEL}
        </p>
      )}
    </Reveal>
  );
}
