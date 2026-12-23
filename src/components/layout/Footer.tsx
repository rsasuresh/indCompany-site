import { ArrowUpRight, Envelope, MapPin, Phone } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  const heading = "text-sm font-semibold text-fg";
  const link = "text-muted transition-colors hover:text-fg";

  return (
    <footer className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="overflow-hidden rounded-[2.5rem] bg-soft">
      <Container className="grid gap-14 pb-16 pt-20 md:grid-cols-2 lg:grid-cols-[1.6fr_1.2fr_0.8fr_1.3fr] lg:gap-12 lg:pt-24">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs leading-relaxed text-muted">{site.description}</p>
          <ul className="mt-8 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full bg-white text-fg/70 shadow-soft transition-colors hover:bg-fg hover:text-white"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className={heading}>Services</h2>
          <ul className="mt-5 space-y-3.5 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className={heading}>Company</h2>
          <ul className="mt-5 space-y-3.5 text-[0.95rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`group inline-flex items-center gap-1 ${link}`}>
                  {l.label}
                  <ArrowUpRight size={13} weight="bold" aria-hidden="true" className="opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            <li className="flex gap-3">
              <Envelope size={18} weight="duotone" className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} weight="duotone" className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} weight="duotone" className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <address className="not-italic leading-relaxed text-muted">
                <span className="block font-medium text-fg">{site.address.label}</span>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.country}
              </address>
            </li>
          </ul>
          <ButtonLink href="/contact" size="md" className="mt-8" arrow>
            Start a project
          </ButtonLink>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <a href="#main" className="transition-colors hover:text-fg">
          Back to top ↑
        </a>
      </Container>

      {/* Oversized wordmark, cropped by the bottom edge */}
      <p
        aria-hidden="true"
        className="display pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[21vw] leading-none text-fg/[0.06]"
      >
        {site.shortName}
      </p>
      </div>
    </footer>
  );
}
