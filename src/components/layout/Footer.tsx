import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { navLinks, site } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  const heading = "label-mono text-page/45";
  const link = "transition-colors hover:text-electric";

  return (
    <footer className="stage text-page/70">
      <Container className="grid gap-14 pb-16 pt-20 md:grid-cols-2 lg:grid-cols-[1.5fr_1.2fr_0.8fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-6 max-w-xs text-[0.95rem] leading-relaxed text-page/60">{site.description}</p>
          <ul className="mt-7 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-10 place-items-center rounded-full border border-page/20 text-page/70 transition duration-300 hover:border-electric hover:bg-electric hover:text-page"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Services">
          <h2 className={heading}>Services</h2>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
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
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={`group inline-flex items-center gap-1 ${link}`}>
                  {l.label}
                  <ArrowUpRight size={14} aria-hidden="true" className="opacity-0 transition group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="mt-5 space-y-4 text-[0.95rem]">
            <li className="flex gap-3">
              <Mail size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className={link}>
                {site.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
              <address className="not-italic">
                <span className="block font-medium text-page">{site.address.label}</span>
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

      <Container className="flex flex-col gap-2 border-t border-page/15 py-6 text-sm text-page/50 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.legalName}. All rights reserved.
        </p>
        <a href="#main" className={link}>
          Back to top ↑
        </a>
      </Container>

      {/* Oversized wordmark, cropped by the bottom of the page */}
      <p
        aria-hidden="true"
        className="display pointer-events-none -mb-[0.2em] select-none whitespace-nowrap text-center text-[19vw] leading-none text-page/[0.07]"
      >
        {site.shortName}
        <span className="text-electric">.</span>
      </p>
    </footer>
  );
}
