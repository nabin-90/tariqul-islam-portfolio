import { BackToTop } from "@/components/layout/back-to-top";
import { navItems, profile } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface transition-colors duration-200">
      <div className="container-page flex flex-col gap-8 py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-display text-lg font-semibold tracking-tight text-foreground">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-muted">{profile.role}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-block py-1 text-xs font-medium uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {profile.socials.length > 0 && (
          <ul className="flex flex-wrap gap-4">
            {profile.socials.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 text-xs text-muted transition-colors hover:text-accent"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="container-page flex flex-wrap items-center justify-between gap-4 border-t border-line py-6">
        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
