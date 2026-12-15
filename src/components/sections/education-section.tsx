import { education, educationCopy } from "@/data/education";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatDateRange } from "@/lib/format";

export function EducationSection() {
  if (education.length === 0) return null;

  return (
    <section
      id="education"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={educationCopy} />

        <Reveal delay={0.08}>
          <ol className="mt-12 border-l border-line pl-6 sm:pl-10">
            {education.map((item, index) => (
              <li key={`${item.institution}-${index}`} className="relative pb-10 last:pb-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[1.56rem] top-2 h-2 w-2 bg-accent sm:-left-[2.56rem]"
                />
                <div className="grid gap-3 sm:grid-cols-[12rem_1fr] sm:gap-8">
                  <p className="pt-1 text-xs uppercase tracking-[0.12em] text-muted">
                    {formatDateRange(item.startDate, item.endDate)}
                  </p>

                  <div className="border border-line bg-surface p-6 sm:p-8">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                      {item.qualification}
                    </h3>
                    <p className="mt-1 text-sm text-accent">{item.institution}</p>
                    {item.location && (
                      <p className="mt-2 text-xs text-muted">{item.location}</p>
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
