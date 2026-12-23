import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

const tints = ["bg-tint-blue", "bg-tint-violet", "bg-tint-mint", "bg-tint-peach"];

/**
 * Selected work as large cards that pin near the top and stack over each other
 * as the page scrolls. The full, filterable list lives on the Portfolio page.
 */
export function Portfolio() {
  const shown = projects.filter((p) => p.image).slice(0, 4);

  return (
    <section id="projects" className="section-y">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Work we&apos;re <span className="accent-word">proud of</span>
              </>
            }
          >
            A sample of what we have shipped, from first-version startups to systems teams rely on every day.
          </SectionHeading>
          <Reveal className="shrink-0">
            <ButtonLink href="/portfolio" variant="secondary" arrow>
              See all projects
            </ButtonLink>
          </Reveal>
        </div>

        <ul className="mt-16 lg:mt-20">
          {shown.map((p, i) => (
            <li key={p.slug} className="sticky mb-6 last:mb-0" style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}>
              <Link
                href="/portfolio"
                className={clsx(
                  "group grid overflow-hidden rounded-[2.5rem] border border-white shadow-[0_-12px_40px_-20px_rgb(16_24_40/0.18)] lg:min-h-[34rem] lg:grid-cols-[1fr_1.35fr]",
                  tints[i % tints.length],
                )}
              >
                <div className="flex flex-col p-8 sm:p-12">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-fg shadow-soft">{p.category}</span>
                    <span className="font-mono text-sm text-fg/40">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="display mt-10 text-4xl text-fg sm:text-5xl">{p.title}</h3>
                  <p className="mt-5 max-w-md leading-relaxed text-fg/65">{p.description}</p>
                  <ul aria-label="Technologies used" className="mt-8 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-white/70 px-3 py-1 text-sm text-fg/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto inline-flex items-center gap-2 pt-10 font-medium text-fg">
                    <span className="grid size-11 place-items-center rounded-full bg-fg text-white transition-transform duration-500 ease-out-soft group-hover:rotate-45">
                      <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
                    </span>
                    View project
                  </span>
                </div>
                <div className="relative min-h-72 lg:min-h-0">
                  <div className="absolute inset-0 overflow-hidden rounded-tl-[1.75rem] border-l border-t border-white bg-white shadow-float max-lg:left-8 max-lg:top-0 lg:left-0 lg:top-12">
                    <Image
                      src={p.image!}
                      alt={`${p.title} interface`}
                      fill
                      sizes="(min-width: 1024px) 55vw, 90vw"
                      className="object-cover object-left-top transition-transform duration-1000 ease-out-soft group-hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
