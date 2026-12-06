import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** The six steps, in order, as numbered panels. The last step is highlighted. */
export function Process() {
  return (
    <section id="process" className="section-y">
      <Container>
        <SectionHeading eyebrow="How we work" title="Our development process">
          Six steps, in this order, every time. You always know where your project is and what comes next.
        </SectionHeading>

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {processSteps.map((step, i) => {
            const last = i === processSteps.length - 1;
            return (
              <li key={step.title}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className={clsx("flex h-full min-h-72 flex-col rounded-[2rem] p-8 sm:p-10", last ? "bg-fg text-white" : "bg-surface text-fg")}>
                    <span className={clsx("font-mono text-sm", last ? "text-white/60" : "text-muted")}>Step {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="display mt-auto pt-14 text-3xl">{step.title}</h3>
                    <p className={clsx("mt-3 text-lg leading-relaxed", last ? "text-white/70" : "text-muted")}>{step.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
