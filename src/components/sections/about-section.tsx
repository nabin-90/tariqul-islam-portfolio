import { Reveal } from "@/components/ui/reveal";
import { about, profile } from "@/data/site";

export function AboutSection() {
  return (
    <section id="about" className="section-anchor section-padding border-b border-line">
      <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <Reveal>
          <h2 className="text-section-title text-foreground">About Me</h2>
          <div aria-hidden="true" className="mt-6 h-px w-20 bg-accent" />
          <p className="mt-6 max-w-md text-sm leading-6 text-muted">
            Professional profile of {profile.name}, {profile.role}.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-line bg-surface p-6 sm:p-9">
            {about.biography && (
              <p className="text-lg leading-8 text-foreground">
                {about.biography}
              </p>
            )}

            <dl className="mt-8 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
              {about.careerOverview && (
                <div>
                  <dt className="text-eyebrow">Career overview</dt>
                  <dd className="mt-3 text-sm leading-6 text-muted">
                    {about.careerOverview}
                  </dd>
                </div>
              )}

              {about.philosophy && (
                <div>
                  <dt className="text-eyebrow">Professional philosophy</dt>
                  <dd className="mt-3 text-sm leading-6 text-muted">
                    {about.philosophy}
                  </dd>
                </div>
              )}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
