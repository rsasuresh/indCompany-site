import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { techStack } from "@/content/home";

/** The tools we build with, one row per group, set like a table of contents. */
export function TechStack() {
  return (
    <section id="tech" className="section-y">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <SectionHeading
          eyebrow="Tech stack"
          title={
            <>
              Proven tools, <span className="accent-word">no fads</span>
            </>
          }
        >
          Current, well-supported technology chosen for each product, so your own team can pick it up later.
        </SectionHeading>

        <dl className="border-b-[1.5px] border-fg">
          {techStack.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.04}>
              <div className="grid gap-4 border-t-[1.5px] border-fg py-6 sm:grid-cols-[10rem_1fr] sm:items-baseline">
                <dt className="label-mono text-muted">{g.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-surface px-4 py-1.5 text-fg transition-colors duration-300 hover:border-fg hover:bg-lime"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
