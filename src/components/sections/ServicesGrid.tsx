"use client";

import { ArrowUpRight, Check } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import Image from "next/image";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Modal } from "@/components/ui/Modal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePointerGlow } from "@/components/ui/usePointerGlow";
import { projects } from "@/content/projects";
import { services, type Service } from "@/content/services";
import { trackInterest } from "@/lib/signals-store";

/**
 * Bento layout for the eight services on a four-column grid:
 * row 1-2: [ 0 big, 2x2 ][ 1 ][ 2 ] / [ 3 ][ 4 ]
 * row 3:   [ 5 ][ 6 ][ 7 wide ]
 */
const layout: Record<number, string> = {
  0: "lg:col-span-2 lg:row-span-2",
  7: "lg:col-span-2",
};
const tints = ["bg-soft", "bg-tint-violet", "bg-tint-mint", "bg-tint-peach", "bg-tint-pink", "bg-tint-blue", "bg-tint-mint", "bg-soft"];
/** Cards that show a project screen, and which project. */
const pictures: Record<number, string> = { 0: "ledgerline", 7: "freightboard" };

/**
 * Services as a bento grid of rounded pastel cards. Two of them carry real project
 * screens. Choosing a card opens a pop-up window explaining that service.
 */
export function ServicesGrid() {
  // `selected` keeps the last service in place while the window fades out.
  const [selected, setSelected] = useState<Service>(services[0]);
  const [open, setOpen] = useState(false);
  // One set of handlers serves every card: they act on the card under the pointer.
  const glow = usePointerGlow<HTMLButtonElement>({ tilt: 4 });

  return (
    <section id="services" className="section-y">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                Everything it takes <span className="accent-word">to ship</span>
              </>
            }
          >
            One team for the whole job. Bring us in for a single piece or hand us the product end to end.
          </SectionHeading>
          <Reveal className="shrink-0">
            <ButtonLink href="/services" variant="secondary" arrow>
              All services
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:auto-rows-[minmax(17rem,auto)] lg:grid-cols-4">
          {services.map((s, i) => {
            const project = pictures[i] ? projects.find((p) => p.slug === pictures[i]) : undefined;
            const big = i === 0;
            return (
              <li key={s.slug} className={clsx(layout[i])}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <button
                    type="button"
                    aria-haspopup="dialog"
                    {...glow}
                    onClick={() => {
                      setSelected(s);
                      setOpen(true);
                      trackInterest(s.slug, 3);
                    }}
                    className={clsx(
                      "spotlight group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[2rem] border border-line p-7 text-left transition-[translate,transform] duration-500 ease-out-soft hover:-translate-y-1 sm:p-8",
                      tints[i],
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-14 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                        <s.icon size={28} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="grid size-11 place-items-center rounded-full bg-white text-fg shadow-soft transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:bg-fg group-hover:text-white">
                        <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                      </span>
                    </div>

                    {project?.image && (
                      <div
                        className={clsx(
                          "relative mt-8 overflow-hidden rounded-2xl border border-line bg-white shadow-lift transition-transform duration-700 ease-out-soft group-hover:-translate-y-1",
                          big ? "aspect-[16/10]" : "aspect-[16/7]",
                        )}
                      >
                        <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover object-top" />
                      </div>
                    )}

                    <div className="mt-auto pt-10">
                      <h3 className={clsx("font-semibold tracking-tight text-fg", big ? "display text-3xl sm:text-4xl" : "text-lg sm:text-xl")}>
                        {s.title}
                      </h3>
                      <p className={clsx("mt-3 leading-relaxed text-fg/65", big && "max-w-md")}>{s.summary}</p>
                    </div>
                  </button>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="service-modal-title">
        <span className="grid size-14 place-items-center rounded-2xl bg-tint-violet text-fg">
          <selected.icon size={28} weight="duotone" aria-hidden="true" />
        </span>
        <h2 id="service-modal-title" className="display mt-7 pr-10 text-3xl text-fg sm:text-4xl">
          {selected.title}
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-fg/80">{selected.summary}</p>

        <h3 className="label-mono mt-10 text-muted">What it is for</h3>
        <p className="mt-3 leading-relaxed text-fg/80">{selected.detail}</p>

        <h3 className="label-mono mt-8 text-muted">Choose this when</h3>
        <p className="mt-3 leading-relaxed text-fg/80">{selected.chooseWhen}</p>

        <h3 className="label-mono mt-8 text-muted">What you get</h3>
        <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {selected.deliverables.map((d) => (
            <li key={d} className="flex items-center gap-3 rounded-2xl bg-soft px-4 py-3 text-[0.95rem]">
              <Check size={16} weight="bold" className="shrink-0 text-electric" aria-hidden="true" />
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
