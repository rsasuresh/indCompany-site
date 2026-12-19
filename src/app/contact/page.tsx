import { Clock, Mail, MapPin, Phone } from "lucide-react";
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

export default function ContactPage() {
  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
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
        <Container className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <ContactForm />

          <aside aria-label="Contact details" className="lg:pt-4">
            <dl className="space-y-7">
              {details.map((d) => (
                <div key={d.label} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-linear-to-b from-fg/10 to-fg/[0.02] text-electric">
                    <d.icon size={20} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-sm text-muted">{d.label}</dt>
                    <dd className="mt-0.5 text-lg text-fg">
                      {d.href ? (
                        <a href={d.href} className="transition-colors hover:text-electric">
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

            <div className="mt-10 border-t border-line pt-8">
              <h2 className="label-mono text-fg/45">Follow us</h2>
              <ul className="mt-4 flex gap-2">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="glass grid size-11 place-items-center rounded-full text-muted transition hover:-translate-y-0.5 hover:text-fg"
                    >
                      <SocialIcon name={s.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map placeholder: replace with an embedded map of your office */}
            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-line bg-surface">
              <div aria-hidden="true" className="bg-grid absolute inset-0 [background-size:32px_32px] [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="relative grid size-12 place-items-center rounded-full bg-linear-to-br from-violet to-electric text-white shadow-[0_0_0_10px_color-mix(in_oklab,var(--color-electric)_15%,transparent),0_0_40px_var(--color-electric)]">
                  <MapPin size={20} aria-hidden="true" />
                </span>
              </div>
              <p className="absolute inset-x-0 bottom-4 text-center text-sm text-muted">{site.address.line2}</p>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
