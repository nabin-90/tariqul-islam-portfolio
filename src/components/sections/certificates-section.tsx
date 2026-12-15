import Image from "next/image";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { certificates, certificatesCopy } from "@/data/certificates";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";

export function CertificatesSection() {
  if (certificates.length === 0) return null;

  return (
    <section
      id="certificates"
      className="section-anchor section-padding border-b border-line"
    >
      <div className="container-page">
        <SectionHeading copy={certificatesCopy} />

        <Reveal delay={0.08}>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate, index) => (
              <article
                key={`${certificate.title}-${index}`}
                className="border border-line bg-surface p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent"
              >
                {certificate.image && (
                  <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden border border-line bg-background">
                    <Image
                      src={certificate.image}
                      alt={certificate.imageAlt ?? certificate.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                    />
                  </div>
                )}

                <BadgeCheck aria-hidden="true" className="h-5 w-5 text-accent" />
                <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-foreground">
                  {certificate.title}
                </h3>
                {certificate.issuer && (
                  <p className="mt-1 text-sm text-muted">{certificate.issuer}</p>
                )}
                {certificate.issueDate && (
                  <p className="mt-2 text-xs text-muted">{certificate.issueDate}</p>
                )}

                {certificate.credentialUrl && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent transition-colors hover:text-foreground"
                  >
                    Verify credential
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
