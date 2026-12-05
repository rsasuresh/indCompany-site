import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** Six numbered steps beside a heading that stays in view on large screens. */
export function Process() {
  return (
    <section id="process" className="section-y bg-surface">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            eyebrow="Process"
            title={
              <>
                A clear path from <span className="accent-word">idea</span> to launch
              </>
            }
          >
            Six steps, in this order, every time. You always know where your project is and what comes next.
          </SectionHeading>
        </div>

        <ol className="lg:col-span-7">
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal className="grid grid-cols-[3.5rem_1fr] gap-x-4 border-t border-line py-9 sm:grid-cols-[5rem_1fr]">
                <span className="grid size-11 place-items-center rounded-full bg-electric text-sm font-semibold text-white sm:size-12">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="pt-1.5 text-2xl font-semibold tracking-tight text-fg">{step.title}</h3>
                  <p className="mt-2.5 max-w-md leading-relaxed text-muted">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
