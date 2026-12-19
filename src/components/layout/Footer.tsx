import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line bg-stage text-muted">
      <div aria-hidden="true" className="absolute left-1/2 top-0 -z-10 h-px w-[min(56rem,90%)] -translate-x-1/2 bg-linear-to-r from-transparent via-electric/70 to-transparent" />
      <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -z-10 h-80 w-[70rem] max-w-full -translate-x-1/2 rounded-[50%] bg-glow/25 blur-[120px]" />
      <Container className="grid gap-14 pb-14 pt-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-muted">{site.description}</p>
          <ul className="mt-7 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-line bg-fg/[0.03] text-muted transition duration-300 hover:border-electric/60 hover:text-fg hover:shadow-[0_0_20px_-4px_var(--color-electric)]"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="label-mono text-fg/50">Services</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-muted">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition-colors hover:text-fg">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="label-mono text-fg/50">Quick links</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem] text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1 transition-colors hover:text-fg">
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="label-mono text-fg/50">Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem] text-muted">
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-fg/40" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-fg/40" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-fg">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-fg/40" aria-hidden="true" />
              <address className="not-italic">
                <span className="block font-medium text-fg">{site.address.label}</span>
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

      <Container className="flex flex-col gap-2 border-t border-line py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <a href="#main" className="transition-colors hover:text-fg">
          Back to top
        </a>
      </Container>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <p
        aria-hidden="true"
        className="display pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[18.4vw] leading-none text-transparent bg-linear-to-b from-fg/[0.09] to-transparent to-80% bg-clip-text"
      >
        {site.shortName}
      </p>
    </footer>
  );
}
