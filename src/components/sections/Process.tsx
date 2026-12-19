import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** The six steps, in order, as a timeline: a glowing line with a numbered node per step. */
export function Process() {
  return (
    <section id="process" className="section-y">
      <Container>
        <SectionHeading eyebrow="How we work" title={<>Our development <span className="accent-word">process</span></>}>
          Six steps, in this order, every time. You always know where your project is and what comes next.
        </SectionHeading>

        <ol className="relative mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {/* the timeline rail, on phones down the left edge */}
          <span aria-hidden="true" className="absolute bottom-2 left-[1.375rem] top-2 w-px bg-linear-to-b from-electric/70 via-line to-transparent sm:hidden" />
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative max-sm:pl-16">
              <Reveal delay={(i % 3) * 0.08}>
                <div className="flex items-center gap-4 max-sm:absolute max-sm:left-0 max-sm:top-0">
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-electric/40 bg-page font-mono text-sm text-fg shadow-[0_0_24px_-4px_var(--color-electric)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-electric/60 to-line max-sm:hidden" />
                </div>
                <h3 className="display text-2xl text-fg max-sm:pt-1.5 sm:mt-7 sm:text-3xl">{step.title}</h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
