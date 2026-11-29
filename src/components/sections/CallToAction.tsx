import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { Reveal, RiseText } from "@/components/ui/Reveal";

export function CallToAction() {
  return (
    <section className="relative isolate overflow-hidden px-5 py-40 text-center sm:py-56">
      {/* aurora */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="animate-drift absolute bottom-[-45%] left-1/2 h-[90%] w-[120%] -translate-x-1/2 rounded-[100%] bg-linear-to-r from-electric via-[#6a5cff] to-violet opacity-70 blur-[110px]" />
        <div className="animate-drift absolute bottom-[-30%] left-[10%] size-[40vw] rounded-full bg-sky-400/40 blur-[120px] [animation-delay:-6s]" />
        <svg className="absolute inset-0 h-full w-full opacity-40" viewBox="0 0 1200 600" preserveAspectRatio="xMidYMax slice">
          {Array.from({ length: 9 }).map((_, i) => (
            <circle key={i} cx="600" cy="720" r={160 + i * 80} fill="none" stroke="white" strokeOpacity={0.4 - i * 0.04} />
          ))}
        </svg>
        <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-ink to-transparent" />
      </div>

      <RiseText
        text="Have an Idea? Let's Build Something Amazing."
        className="display mx-auto max-w-[13ch] text-[14vw] text-white sm:text-8xl lg:text-[9.5rem]"
      />
      <Reveal delay={0.3}>
        <p className="mx-auto mt-8 max-w-xl text-xl text-white/85">
          Tell us what you have in mind. We reply within one working day with honest first thoughts and next steps.
        </p>
        <Magnetic strength={0.4} className="mt-12">
          <ButtonLink href="/contact" variant="light" size="xl">
            Start Your Project
          </ButtonLink>
        </Magnetic>
      </Reveal>
    </section>
  );
}
