import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  return (
    <footer className="relative border-t border-line bg-navy/60">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{site.description}</p>
          <ul className="mt-6 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="glass grid size-10 place-items-center rounded-full text-mist transition hover:-translate-y-0.5 hover:text-snow"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className="font-sans text-sm font-semibold tracking-normal text-snow">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-mist">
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
          <ul className="mt-4 space-y-2.5 text-sm text-mist">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-snow">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-semibold tracking-normal text-snow">Contact</h2>
          <ul className="mt-4 space-y-3.5 text-sm text-mist">
            <li className="flex gap-3">
              <Mail size={16} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className="transition-colors hover:text-snow">
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-snow">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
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

      <div className="border-t border-line">
        <Container className="flex flex-col gap-2 py-6 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName} All rights reserved.
          </p>
          <p>Designed and built in-house.</p>
        </Container>
      </div>
    </footer>
  );
}
