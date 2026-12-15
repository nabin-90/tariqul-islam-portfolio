import { MapPin } from "lucide-react";
import { experience, experienceCopy } from "@/data/experience";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDateRange } from "@/lib/format";

export function ExperienceSection() {
  if (experience.length === 0) return null;

  return (
    <section
      id="experience"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={experienceCopy} />

        <Reveal delay={0.08}>
          <ol className="mt-12 border-l border-line pl-6 sm:pl-10">
            {experience.map((item, index) => (
              <li key={`${item.company}-${index}`} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.56rem] top-2 h-2 w-2 bg-accent sm:-left-[2.56rem]"
                />
                <div className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <p className="pt-1 text-xs uppercase tracking-[0.12em] text-muted">
                    {formatDateRange(item.startDate, item.endDate)}
                  </p>

                  <div className="border border-line bg-surface p-6 transition-[border-color] duration-200 hover:border-accent sm:p-8">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                      {item.position}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{item.company}</p>
                    {item.location && (
                      <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                        <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                        {item.location}
                      </p>
                    )}
                    {item.description && (
                      <p className="mt-5 text-sm leading-6 text-muted">
                        {item.description}
                      </p>
                    )}
                    {item.responsibilities.length > 0 && (
                      <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-6 text-muted marker:text-accent">
                        {item.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    )}
                    {item.achievements.length > 0 && (
                      <div className="mt-6 border-t border-line pt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                          Achievements
                        </p>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-foreground marker:text-accent">
                          {item.achievements.map((achievement) => (
                            <li key={achievement}>{achievement}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
