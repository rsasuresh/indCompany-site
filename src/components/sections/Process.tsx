import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** The six steps, in order: big serif numerals over ink rules, three to a row. */
export function Process() {
  return (
    <section id="process" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          title={
            <>
              Six steps, <span className="accent-word">every time</span>
            </>
          }
        >
          The same order on every project. You always know where your project is and what comes next.
        </SectionHeading>

        <ol className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {processSteps.map((step, i) => (
            <li key={step.title} className="border-t-[1.5px] border-fg pb-12 pt-6">
              <Reveal delay={(i % 3) * 0.06}>
                <div className="flex items-start justify-between">
                  <span className="serif text-7xl leading-none text-electric">{i + 1}</span>
                  <span className="label-mono pt-2 text-muted">Step {String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="display mt-8 text-3xl text-fg">{step.title}</h3>
                <p className="mt-3 max-w-sm text-lg leading-relaxed text-muted">{step.body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
