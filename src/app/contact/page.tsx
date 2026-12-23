import { ArrowUpRight, ChatsCircle, Clock, Envelope, MapPin, MapTrifold, Phone } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Tell ${site.name} about your project. We reply within one working day.`,
  alternates: { canonical: "/contact" },
};

/** The same card look as the contact form: white, rounded, a soft shadow, a header and a grey footer strip. */
const card = "overflow-hidden rounded-[2rem] border border-line bg-white shadow-float";
const cardHeader = "flex items-start gap-4 border-b border-line px-7 py-7 sm:px-8";
const cardFooter = "flex flex-wrap items-center justify-between gap-4 border-t border-line bg-soft px-7 py-5 sm:px-8";

export default function ContactPage() {
  const details = [
    { icon: Envelope, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    {
      icon: MapPin,
      label: site.address.label,
      value: `${site.address.line1}, ${site.address.line2}, ${site.address.country}`,
    },
    { icon: Clock, label: "Hours", value: site.hours },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact" title="Tell us what you want to build.">
        Fill in the form and we will reply within one working day. No sales script, just a conversation about
        whether we are the right team for it.
      </PageHeader>

      <section className="section-b">
        <Container className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
          <ContactForm />

          <aside aria-label="Contact details" className="space-y-6">
            {/* Contact details card */}
            <div className={card}>
              <div className={cardHeader}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tint-blue text-fg">
                  <ChatsCircle size={24} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-fg">Contact details</h2>
                  <p className="mt-1 text-sm text-muted">Prefer to reach us directly? Use any of these.</p>
                </div>
              </div>

              <dl className="divide-y divide-line px-7 sm:px-8">
                {details.map((d) => (
                  <div key={d.label} className="flex gap-4 py-5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-soft text-fg">
                      <d.icon size={20} weight="duotone" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-sm text-muted">{d.label}</dt>
                      <dd className="mt-0.5 break-words text-fg">
                        {d.href ? (
                          <a href={d.href} className="font-medium transition-colors hover:text-electric">
                            {d.value}
                          </a>
                        ) : (
                          d.value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className={cardFooter}>
                <h3 className="text-sm font-medium text-fg">Follow us</h3>
                <ul className="flex gap-2">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="grid size-10 place-items-center rounded-full border border-line bg-white text-fg/70 transition hover:border-fg hover:bg-fg hover:text-white"
                      >
                        <SocialIcon name={s.icon} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Map card. The map itself is a placeholder: replace it with an embedded map of your office. */}
            <div className={card}>
              <div className={cardHeader}>
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-tint-mint text-fg">
                  <MapTrifold size={24} weight="duotone" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-fg">Visit our office</h2>
                  <p className="mt-1 text-sm text-muted">
                    {site.address.locality}, {site.address.region}
                  </p>
                </div>
              </div>

              <div className="p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-tint-blue">
                  <div aria-hidden="true" className="bg-grid absolute inset-0 [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
                  <div aria-hidden="true" className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric/15 blur-[60px]" />
                  <div className="absolute inset-0 grid place-items-center">
                    <span className="relative grid size-12 place-items-center rounded-full bg-fg text-white shadow-[0_0_0_10px_rgb(255_255_255/0.7)]">
                      <MapPin size={22} weight="fill" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>

              <div className={cardFooter}>
                <p className="text-sm text-muted">{site.address.line2}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.address.line1}, ${site.address.line2}, ${site.address.country}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-electric"
                >
                  Get directions
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
