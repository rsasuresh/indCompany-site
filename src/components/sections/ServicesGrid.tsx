"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/content/services";

/**
 * Services as numbered panels, each with its deliverables as tags.
 * Choosing a panel opens a pop-up window explaining that service.
 */
export function ServicesGrid() {
  // `selected` keeps the last service in place while the window fades out.
  const [selected, setSelected] = useState<Service>(services[0]);
  const [open, setOpen] = useState(false);

  return (
    <section id="services" className="section-y">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Services" title="Our services">
            One team for the whole job. Bring us in for a single piece or hand us the product end to end.
          </SectionHeading>
          <Reveal>
            <ButtonLink href="/services" variant="secondary" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20">
          {services.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={(i % 2) * 0.06} className="h-full">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => {
                    setSelected(s);
                    setOpen(true);
                  }}
                  className="group flex h-full w-full cursor-pointer flex-col rounded-[2rem] bg-surface p-8 text-left transition-colors duration-500 hover:bg-fg hover:text-white sm:rounded-[2.5rem] sm:p-10"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-mono text-sm text-muted transition-colors duration-500 group-hover:text-white/60">
                      {String(i + 1).padStart(3, "0")}
                    </span>
                    <span className="grid size-11 place-items-center rounded-full bg-white text-fg transition-transform duration-500 ease-out-soft group-hover:rotate-90">
                      <Plus size={20} aria-hidden="true" />
                    </span>
                  </span>
                  <span className="display mt-14 block text-3xl sm:mt-20 sm:text-[2.5rem]">{s.title}</span>
                  <span className="mt-4 block max-w-md text-lg leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/70">
                    {s.summary}
                  </span>
                  <span className="mt-8 flex flex-wrap gap-2">
                    {s.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border border-fg/12 px-3.5 py-1.5 text-sm transition-colors duration-500 group-hover:border-white/25"
                      >
                        {d}
                      </span>
                    ))}
                  </span>
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="service-modal-title">
        <span className="grid size-14 place-items-center rounded-full bg-fg text-white">
          <selected.icon size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="service-modal-title" className="display mt-7 pr-10 text-4xl text-fg sm:text-5xl">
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
            <li key={d} className="flex items-center gap-3 rounded-2xl bg-surface px-4 py-3 text-[0.95rem]">
              <Check size={16} className="shrink-0" aria-hidden="true" />
              {d}
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact" arrow>
            Start a project
          </ButtonLink>
          <ButtonLink href={`/services#${selected.slug}`} variant="secondary">
            See all services
          </ButtonLink>
        </div>
      </Modal>
    </section>
  );
}
