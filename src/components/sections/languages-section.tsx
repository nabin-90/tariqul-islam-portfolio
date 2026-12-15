import { languages, languagesCopy } from "@/data/languages";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function LanguagesSection() {
  if (languages.length === 0) return null;

  return (
    <section
      id="languages"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={languagesCopy} />

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {languages.map((language) => (
              <article
                key={language.name}
                className="border border-line bg-surface p-6"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                  {language.name}
                </h3>
                <ul className="mt-4 space-y-2">
                  {language.skills.map((skill) => (
                    <li key={skill} className="text-sm leading-6 text-muted">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
