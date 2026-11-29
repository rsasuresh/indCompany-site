import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

export function Process({ tone = "light" }: { tone?: "light" | "dark" }) {
  const light = tone === "light";
  return (
    <section id="process" className={`pb-24 sm:pb-32 ${light ? "text-ink" : "pt-24 sm:pt-32"}`}>
      <Container>
        <SectionHeading title="Our development process" tone={tone}>
          Six steps, in this order, every time. You always know where your project is and what comes next.
        </SectionHeading>
        <ol className="mt-14 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {processSteps.map((step, i) => (
            <li key={step.title} className="relative pl-14 pr-6 lg:pl-0">
              {/* connector line */}
              <span
                aria-hidden="true"
                className={`absolute left-5 top-10 h-[calc(100%+2.5rem)] w-px lg:left-10 lg:top-5 lg:h-px lg:w-full ${
                  light ? "bg-ink/15" : "bg-line"
                } ${i === processSteps.length - 1 ? "hidden" : ""}`}
              />
              <span
                className={`absolute left-0 top-0 grid size-10 place-items-center rounded-full font-display text-base font-semibold lg:relative ${
                  i === processSteps.length - 1
                    ? "bg-linear-to-br from-electric to-violet text-white"
                    : light
                      ? "bg-ink text-white"
                      : "bg-white text-ink"
                }`}
              >
                {i + 1}
              </span>
              <h3 className={`text-lg font-semibold leading-snug lg:mt-6 ${light ? "text-ink" : "text-snow"}`}>
                {step.title}
              </h3>
              <p className={`mt-2 text-[15px] leading-relaxed ${light ? "text-slate-600" : "text-mist"}`}>
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
