import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";

const promises = [
  { title: "Quick response", body: "We reply within one working day." },
  { title: "Clear next steps", body: "A short call, then a written plan and quote." },
  { title: "No obligation", body: "Honest first thoughts, whether or not we work together." },
];

/** Closing call to action: a framed panel lit from below, with a rotating gradient edge. */
export function CallToAction() {
  return (
    <section className="section-b">
      <Container>
        <div className="spin-border isolate rounded-[2.5rem]">
          <div className="stage rounded-[2.5rem] border border-line px-6 py-20 text-center sm:px-12 sm:py-28">
            <StageLight rings="center" />
            <Reveal>
              <Eyebrow className="mx-auto">Let&apos;s talk</Eyebrow>
              <h2 className="display text-gradient mx-auto mt-8 max-w-4xl pb-2 text-[11vw] sm:text-7xl lg:text-[5.5rem]">
                Have an idea? <span className="accent-word">Let&apos;s build it.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
                Tell us what you want to make. We&apos;ll come back with honest thoughts and a clear plan.
              </p>
            </Reveal>

            <Reveal delay={0.15} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="xl" arrow>
                Start your project
              </ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary" size="xl">
                See our work
              </ButtonLink>
            </Reveal>

            <dl className="mx-auto mt-16 grid max-w-4xl gap-6 text-left sm:grid-cols-3">
              {promises.map((p, i) => (
                <Reveal key={p.title} delay={0.2 + i * 0.06}>
                  <div className="border-t border-line pt-5">
                    <dt className="font-medium text-fg">{p.title}</dt>
                    <dd className="mt-1.5 text-sm text-muted">{p.body}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
