import { AboutSection } from "@/components/sections/about-section";
import { ContactSection } from "@/components/sections/contact-section";
import { CertificatesSection } from "@/components/sections/certificates-section";
import { CreativeWorksSection } from "@/components/sections/creative-works-section";
import { EducationSection } from "@/components/sections/education-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ExpertiseSection } from "@/components/sections/expertise-section";
import { HeroSection } from "@/components/sections/hero-section";
import { LanguagesSection } from "@/components/sections/languages-section";

// Phase 10 — hidden unsupported sections removed from rendering:
//   Projects (fictional), Career Highlights (fictional metrics), Testimonials.
// No fictional content fills empty sections; those components also no-op when
// their data arrays are empty.
// Phase 17.3 — Languages + Creative Works added from the official CV.

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ExperienceSection />
      <EducationSection />
      <LanguagesSection />
      <CertificatesSection />
      <CreativeWorksSection />

      <ContactSection />
    </>
  );
}
