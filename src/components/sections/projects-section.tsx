import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, projectsCopy } from "@/data/projects";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProjectsSection() {
  if (projects.length === 0) return null;

  return (
    <section
      id="projects"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={projectsCopy} sample />

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.slug}
                className="group flex flex-col border border-line bg-surface transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                {project.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-line bg-background">
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                    {project.category}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-foreground">
                    {project.title}
                  </h3>
                  {project.role && (
                    <p className="mt-1 text-xs text-muted">{project.role}</p>
                  )}
                  <p className="mt-4 text-sm leading-6 text-muted">
                    {project.summary}
                  </p>

                  {(project.challenge || project.approach || project.results) && (
                    <details className="group mt-5 border-t border-line pt-4">
                      <summary className="cursor-pointer text-xs font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:text-accent">
                        View details
                      </summary>
                      <div className="mt-4 space-y-4 text-sm leading-6 text-muted">
                        {project.challenge && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                              Challenge
                            </p>
                            <p className="mt-1">{project.challenge}</p>
                          </div>
                        )}
                        {project.approach && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                              Approach
                            </p>
                            <p className="mt-1">{project.approach}</p>
                          </div>
                        )}
                        {project.results && (
                          <div>
                            <p className="text-[11px] uppercase tracking-[0.16em] text-accent">
                              Results
                            </p>
                            <p className="mt-1">{project.results}</p>
                          </div>
                        )}
                      </div>
                    </details>
                  )}

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex min-h-11 items-center gap-2 self-start text-xs font-semibold uppercase tracking-[0.12em] text-accent transition-colors hover:text-foreground"
                    >
                      View project
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
