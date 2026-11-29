import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal, RiseText } from "@/components/ui/Reveal";

/** Closing call to action: the one saturated panel on an otherwise white page. */
export function CallToAction() {
  return (
    <section className="section-y">
      <Container>
        <div className="spin-border isolate rounded-[3rem]">
          <div className="relative overflow-hidden rounded-[3rem] bg-linear-to-br from-electric via-[#5a55ff] to-violet px-6 py-28 text-center sm:px-16 sm:py-40">
            <div aria-hidden="true" className="absolute inset-0">
              <div className="animate-drift absolute -left-[10%] -top-[30%] size-[45vw] rounded-full bg-white/25 blur-[110px]" />
              <div className="animate-drift absolute -bottom-[40%] right-[-5%] size-[45vw] rounded-full bg-[#0a1024]/45 blur-[110px] [animation-delay:-8s]" />
              <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
                {Array.from({ length: 9 }).map((_, i) => (
                  <circle key={i} cx="600" cy="720" r={160 + i * 80} fill="none" stroke="white" strokeOpacity={0.4 - i * 0.04} />
                ))}
              </svg>
            </div>

            <RiseText
              text="Have an Idea? Let's Build Something Amazing."
              className="display relative mx-auto max-w-[15ch] text-[10.4vw] text-white sm:text-7xl lg:text-[6.63rem]"
            />
            <Reveal delay={0.3} className="relative">
              <p className="mx-auto mt-8 max-w-xl text-xl text-white/90">
                Tell us what you have in mind. We reply within one working day with honest first thoughts and next
                steps.
              </p>
              <Magnetic strength={0.4} className="mt-12">
                <ButtonLink href="/contact" variant="light" size="xl">
                  Start Your Project
                </ButtonLink>
              </Magnetic>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
