"use client";

import clsx from "clsx";
import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Spotlight } from "@/components/ui/Spotlight";
import { services, type Service } from "@/content/services";

/**
 * Services as a bento grid: the first service large, the rest as smaller panels.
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
          <SectionHeading eyebrow="Services" title={<>Everything you need, <span className="accent-word">one team</span></>}>
            One team for the whole job. Bring us in for a single piece or hand us the product end to end.
          </SectionHeading>
          <Reveal>
            <ButtonLink href="/services" variant="secondary" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {services.map((s, i) => {
            const featured = i === 0;
            const wide = i === services.length - 1;
            return (
              <li key={s.slug} className={clsx(featured && "sm:col-span-2 lg:row-span-2", wide && "lg:col-span-2")}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <Spotlight className="h-full rounded-[2rem]">
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => {
                        setSelected(s);
                        setOpen(true);
                      }}
                      className={clsx(
                        "group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[2rem] text-left",
                        featured ? "min-h-[26rem] p-8 sm:p-10" : "min-h-64 p-7",
                      )}
                    >
                      {featured && (
                        <>
                          <span aria-hidden="true" className="absolute -bottom-32 -right-24 -z-10 size-96 rounded-full bg-glow/30 blur-[90px]" />
                          <s.icon
                            aria-hidden="true"
                            strokeWidth={0.6}
                            className="absolute -bottom-10 -right-6 -z-10 size-72 text-fg/[0.06] transition-transform duration-700 ease-out-soft group-hover:-translate-y-2 group-hover:rotate-[-4deg]"
                          />
                        </>
                      )}
                      <span className="flex items-center justify-between">
                        <span
                          className={clsx(
                            "grid place-items-center rounded-xl border border-line shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]",
                            featured
                              ? "size-14 bg-linear-to-br from-violet to-electric text-white"
                              : "size-11 bg-linear-to-b from-fg/10 to-fg/[0.02] text-electric",
                          )}
                        >
                          <s.icon size={featured ? 24 : 20} strokeWidth={1.6} aria-hidden="true" />
                        </span>
                        <span className="font-mono text-xs text-fg/35">{String(i + 1).padStart(2, "0")}</span>
                      </span>
                      <span className={clsx("display mt-auto block pt-10 text-fg", featured ? "text-4xl sm:text-5xl" : "text-2xl")}>
                        {s.title}
                      </span>
                      <span className={clsx("mt-3 block leading-relaxed text-muted", featured ? "max-w-md text-lg" : "text-[0.95rem]")}>
                        {s.summary}
                      </span>
                      {featured && (
                        <span className="mt-7 flex flex-wrap gap-2">
                          {s.deliverables.map((d) => (
                            <span key={d} className="rounded-full border border-line bg-fg/[0.03] px-3.5 py-1.5 text-sm text-fg/80">
                              {d}
                            </span>
                          ))}
                        </span>
                      )}
                      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg/60 transition-colors group-hover:text-fg">
                        Learn more
                        <Plus size={15} aria-hidden="true" className="transition-transform duration-500 ease-out-soft group-hover:rotate-90" />
                      </span>
                    </button>
                  </Spotlight>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="service-modal-title">
        <span className="grid size-14 place-items-center rounded-2xl bg-linear-to-br from-violet to-electric text-white">
          <selected.icon size={24} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <h2 id="service-modal-title" className="display mt-7 pr-10 text-4xl text-fg sm:text-5xl">
          {selected.title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-fg/85">{selected.summary}</p>

        <h3 className="mt-9 label-mono text-fg/45">What it is for</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.detail}</p>

        <h3 className="mt-7 label-mono text-fg/45">Choose this when</h3>
        <p className="mt-2 leading-relaxed text-fg/85">{selected.chooseWhen}</p>

        <h3 className="mt-7 label-mono text-fg/45">What you get</h3>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {selected.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-[0.95rem]">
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
