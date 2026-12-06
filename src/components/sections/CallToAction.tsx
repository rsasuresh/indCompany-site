import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";

const promises = [
  { title: "Quick response", body: "We reply within one working day." },
  { title: "Clear next steps", body: "A short call, then a written plan and quote." },
  { title: "No obligation", body: "Honest first thoughts, whether or not we work together." },
];

/** Closing call to action, in the same dark panel as the hero. */
export function CallToAction() {
  return (
    <section className="p-2 sm:p-3">
      <div className="stage px-6 py-20 sm:px-12 sm:py-28 lg:px-20 lg:py-36">
        <StageLight rings="center" />
        <Reveal>
          <Eyebrow tone="dark">Let&apos;s talk</Eyebrow>
          <h2 className="display mt-8 max-w-5xl text-[11.5vw] sm:text-7xl lg:text-[6rem]">
            Have an Idea? Let&apos;s Build Something Amazing.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <dl className="grid gap-8 sm:grid-cols-3">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="border-t border-white/20 pt-5">
                  <dt className="text-lg font-medium">{p.title}</dt>
                  <dd className="mt-2 text-white/65">{p.body}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
          <Reveal delay={0.2} className="lg:justify-self-end">
            <ButtonLink href="/contact" variant="light" size="xl" arrow>
              Start Your Project
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
