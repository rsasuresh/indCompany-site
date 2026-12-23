import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { techStack } from "@/content/home";

/** The tools we build with, one row per group in a single white card. */
export function TechStack() {
  return (
    <section id="tech" className="section-y">
      <Container className="grid gap-14 lg:grid-cols-[1fr_1.5fr] lg:gap-24">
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

        <Reveal>
          <dl className="divide-y divide-white rounded-[2rem] bg-soft">
            {techStack.map((g) => (
              <div key={g.group} className="grid gap-4 p-7 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:p-8">
                <dt className="text-sm font-semibold text-fg">{g.group}</dt>
                <dd className="flex flex-wrap gap-2">
                  {g.items.map((t) => (
                    <span key={t} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-fg/80 shadow-soft">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
}
