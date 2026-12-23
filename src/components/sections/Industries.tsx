import { ArrowUpRight } from "@phosphor-icons/react/ssr";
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
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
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

        <ul className="grid gap-4 sm:grid-cols-2">
          {industries.map((ind, i) => {
            const project = projects.find((p) => p.slug === ind.project);
            return (
              <li key={ind.name}>
                <Reveal delay={(i % 2) * 0.05} className="h-full">
                  <Link href="/portfolio" className="group flex h-full items-center justify-between gap-4 rounded-[1.5rem] bg-soft px-6 py-5 transition-colors duration-300 hover:bg-tint-violet">
                    <span>
                      <span className="block text-lg font-semibold text-fg">{ind.name}</span>
                      {project && <span className="mt-1 block text-sm text-muted">{project.title}</span>}
                    </span>
                    <ArrowUpRight
                      size={18}
                      weight="bold"
                      aria-hidden="true"
                      className="shrink-0 text-fg/40 transition duration-300 group-hover:rotate-45 group-hover:text-fg"
                    />
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
