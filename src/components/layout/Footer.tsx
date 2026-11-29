import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-navy/50">
      <Container className="grid gap-14 pb-10 pt-24 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs leading-relaxed text-mist">{site.description}</p>
          <ul className="mt-7 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="glass grid size-11 place-items-center rounded-full text-mist transition duration-300 hover:-translate-y-1 hover:bg-white/10 hover:text-snow"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-snow">Services</h2>
          <ul className="mt-5 space-y-3 text-mist">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="transition-colors hover:text-snow">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Quick links">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-snow">Quick links</h2>
          <ul className="mt-5 space-y-3 text-mist">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="group inline-flex items-center gap-1 transition-colors hover:text-snow">
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal text-snow">Contact</h2>
          <ul className="mt-5 space-y-4 text-mist">
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-snow">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-snow">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <address className="not-italic">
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

      <Container className="flex flex-col gap-2 border-t border-line py-6 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName} All rights reserved.
        </p>
        <a href="#main" className="transition-colors hover:text-snow">
          Back to top
        </a>
      </Container>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <p
        aria-hidden="true"
        className="display text-gradient pointer-events-none -mb-[0.22em] select-none whitespace-nowrap text-center text-[23vw] leading-none opacity-25"
      >
        {site.name}
      </p>
    </footer>
  );
}
