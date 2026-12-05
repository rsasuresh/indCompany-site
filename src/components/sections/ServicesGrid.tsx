"use client";

import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/content/services";

/**
 * Services as a calm grid of cards on a tinted band.
 * Choosing a card opens a pop-up window explaining that service.
 */
export function ServicesGrid() {
  // `selected` keeps the last service in place while the window fades out.
  const [selected, setSelected] = useState<Service>(services[0]);
  const [open, setOpen] = useState(false);

  return (
    <section id="services" className="section-y bg-surface">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title={
              <>
                Everything you need to <span className="accent-word">ship</span> a product
              </>
            }
          >
            One team for the whole job. Bring us in for a single piece or hand us the product end to end.
          </SectionHeading>
          <Reveal>
            <ButtonLink href="/services" variant="secondary">
              All services
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 4) * 0.05} className="h-full">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setSelected(s);
                    setOpen(true);
                  }}
                  className="card group flex h-full w-full cursor-pointer flex-col rounded-2xl p-7 text-left transition duration-300 ease-out-soft hover:-translate-y-1 hover:border-electric/40 hover:shadow-[0_24px_50px_-28px_rgb(37_99_235/0.35)]"
                >
                  <span className="flex items-start justify-between">
                    <span className="grid size-12 place-items-center rounded-xl bg-electric/[0.08] text-electric transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                      <s.icon size={20} strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      size={18}
                      aria-hidden="true"
                      className="text-muted/60 transition duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric"
                    />
                  </span>
                  <span className="mt-8 block text-lg sm:mt-12 font-semibold leading-snug tracking-tight text-fg">{s.title}</span>
                  <span className="mt-2.5 block text-[0.95rem] leading-relaxed text-muted">{s.summary}</span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="service-modal-title">
        <span className="grid size-12 place-items-center rounded-xl bg-electric text-white">
          <selected.icon size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="service-modal-title" className="display mt-7 pr-10 text-3xl text-fg sm:text-4xl">
          {selected.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-fg/85">{selected.summary}</p>

        <h3 className="mt-9 font-sans text-sm font-medium tracking-normal text-muted">What it is for</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.detail}</p>

        <h3 className="mt-7 font-sans text-sm font-medium tracking-normal text-muted">Choose this when</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.chooseWhen}</p>

        <h3 className="mt-7 font-sans text-sm font-medium tracking-normal text-muted">What you get</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {selected.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3 text-[0.95rem]">
              <Check size={16} className="shrink-0 text-electric" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">Start a project</ButtonLink>
          <ButtonLink href={`/services#${selected.slug}`} variant="secondary">
            See all services
          </ButtonLink>
        </div>
      </Modal>
    </section>
  );
}
