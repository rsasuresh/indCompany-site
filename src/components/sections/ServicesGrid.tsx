"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services, type Service } from "@/content/services";

/**
 * Services on an ink panel, as a large numbered list. Hovering a row turns it orange
 * and shows its icon; choosing a row opens a pop-up window explaining that service.
 */
export function ServicesGrid() {
  // `selected` keeps the last service in place while the window fades out.
  const [selected, setSelected] = useState<Service>(services[0]);
  const [open, setOpen] = useState(false);

  return (
    <section id="services" className="px-2 sm:px-3">
      <div className="stage section-y rounded-[2rem] sm:rounded-[2.75rem]">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              tone="dark"
              eyebrow="What we do"
              title={
                <>
                  Services, <span className="accent-word">end to end</span>
                </>
              }
            >
              One team for the whole job. Bring us in for a single piece or hand us the product end to end.
            </SectionHeading>
            <Reveal className="shrink-0">
              <ButtonLink href="/services" variant="ghost" arrow>
                All services
              </ButtonLink>
            </Reveal>
          </div>

          <ul className="mt-14 border-b border-page/15 lg:mt-20">
            {services.map((s, i) => (
              <li key={s.slug} className="border-t border-page/15">
                <Reveal delay={(i % 4) * 0.04}>
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    onClick={() => {
                      setSelected(s);
                      setOpen(true);
                    }}
                    className="group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-7 text-left sm:grid-cols-[4rem_1fr_1fr_auto] sm:gap-8"
                  >
                    <span className="font-mono text-sm text-page/40 transition-colors group-hover:text-electric">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex items-center gap-4">
                      <span className="display text-2xl transition-[color,transform] duration-500 ease-out-soft group-hover:translate-x-2 group-hover:text-electric sm:text-4xl lg:text-5xl">
                        {s.title}
                      </span>
                    </span>
                    <span className="hidden max-w-sm leading-relaxed text-page/55 transition-colors group-hover:text-page/85 sm:block">
                      {s.summary}
                    </span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-page/25 transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-electric group-hover:bg-electric">
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="service-modal-title">
        <span className="grid size-14 place-items-center rounded-2xl bg-electric text-page">
          <selected.icon size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="service-modal-title" className="display mt-7 pr-10 text-4xl text-fg sm:text-5xl">
          {selected.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-fg/85">{selected.summary}</p>

        <h3 className="label-mono mt-9 text-muted">What it is for</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.detail}</p>

        <h3 className="label-mono mt-7 text-muted">Choose this when</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.chooseWhen}</p>

        <h3 className="label-mono mt-7 text-muted">What you get</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {selected.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-2xl border border-line bg-page px-4 py-3 text-[0.95rem]">
              <Check size={16} className="shrink-0 text-electric" aria-hidden="true" />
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
