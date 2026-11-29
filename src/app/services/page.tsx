import { Check } from "lucide-react";
import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web and mobile apps, UI/UX design, AI and machine learning, cloud, SaaS products and websites.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Everything it takes to ship software.">
        Eight services, one team. Use us for a single piece of the puzzle or for the whole product, from the first
        workshop to long-term support.
      </PageHeader>

      <section className="pb-12">
        <Container>
          <ul className="border-t border-line">
            {services.map((s) => (
              <li
                key={s.slug}
                id={s.slug}
                className="group grid gap-6 border-b border-line py-12 lg:grid-cols-[1fr_1.2fr_0.9fr] lg:gap-12 lg:py-14"
              >
                <div className="flex items-start gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl border border-line bg-white/5 text-snow transition duration-500 group-hover:border-transparent group-hover:bg-linear-to-br group-hover:from-electric group-hover:to-violet">
                    <s.icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <h2 className="text-2xl font-semibold leading-tight text-snow sm:text-3xl">{s.title}</h2>
                </div>
                <div>
                  <p className="text-lg leading-relaxed text-snow/90">{s.summary}</p>
                  <p className="mt-3 leading-relaxed text-mist">{s.detail}</p>
                </div>
                <ul className="space-y-3 self-start">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-snow/90">
                      <Check size={18} className="mt-0.5 shrink-0 text-electric" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-lg text-mist">
              Not sure which of these you need? Describe the problem and we will suggest where to start.
            </p>
            <ButtonLink href="/contact">Talk to us</ButtonLink>
          </div>
        </Container>
      </section>

      <Process tone="dark" />
      <CallToAction />
    </>
  );
}
