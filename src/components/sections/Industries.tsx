import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/content/home";
import { projects } from "@/content/projects";

/** Industries we have built for, each linking to the project that shows it. */
export function Industries() {
  return (
    <section id="industries" className="section-y">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              Built for <span className="accent-word">real</span> businesses
            </>
          }
        >
          Different sectors, the same care. Each one below links to a project we built in it.
        </SectionHeading>

        <Reveal>
          <ul className="flex flex-wrap gap-3 lg:pt-4">
            {industries.map((ind) => {
              const project = projects.find((p) => p.slug === ind.project);
              return (
                <li key={ind.name}>
                  <Link
                    href="/portfolio"
                    className="group inline-flex items-center gap-3 rounded-full border-[1.5px] border-fg bg-surface py-2.5 pl-5 pr-2.5 transition duration-300 hover:-translate-y-0.5 hover:bg-lime hover:shadow-[3px_3px_0_0_var(--color-fg)]"
                  >
                    <span className="text-lg font-medium text-fg sm:text-xl">{ind.name}</span>
                    {project && <span className="label-mono hidden text-muted sm:inline">{project.title}</span>}
                    <span className="grid size-8 place-items-center rounded-full bg-fg text-page transition-transform duration-500 ease-out-soft group-hover:rotate-45">
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
