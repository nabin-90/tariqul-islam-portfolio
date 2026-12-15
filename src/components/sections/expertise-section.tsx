import {
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Handshake,
  Search,
  Target,
  Users,
} from "lucide-react";
import { expertise, expertiseCopy, expertiseIsSample } from "@/data/expertise";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ExpertiseIconName } from "@/types/site";

const icons: Record<ExpertiseIconName, typeof Target> = {
  strategy: Target,
  partnerships: Handshake,
  research: Search,
  relationships: Users,
  growth: ChartNoAxesCombined,
  delivery: BriefcaseBusiness,
};

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={expertiseCopy} sample={expertiseIsSample} />

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {expertise.map((item) => {
              const Icon = icons[item.icon];

              return (
                <article
                  key={item.title}
                  className="h-full bg-surface p-6 transition-colors duration-200 hover:bg-background sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 items-center justify-center border border-line text-accent"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-6 font-display text-lg font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {item.description}
                    </p>
                  )}
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
