import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative mx-2 mb-2 overflow-hidden rounded-[2rem] bg-stage text-white/70 sm:mx-3 sm:mb-3 sm:rounded-[2.75rem]">
      <Container className="grid gap-14 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-white/70">{site.description}</p>
          <ul className="mt-7 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-lg border border-white/15 text-white/75 transition duration-300 hover:border-electric hover:bg-electric hover:text-white"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white">Services</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-white/70">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition-colors hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white">Quick links</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-white/70">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1 transition-colors hover:text-white">
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white">Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem] text-white/70">
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-white/50" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-white/50" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-white/50" aria-hidden="true" />
              <address className="not-italic">
                <span className="block font-medium text-white">{site.address.label}</span>
                {site.address.line1}
                <br />
                {site.address.line2}
                <br />
                {site.address.country}
              </address>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <a href="#main" className="transition-colors hover:text-white">
          Back to top
        </a>
      </Container>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <p
        aria-hidden="true"
        className="display pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[18.4vw] leading-none text-white/[0.04]"
      >
        {site.shortName}
      </p>
    </footer>
  );
}
