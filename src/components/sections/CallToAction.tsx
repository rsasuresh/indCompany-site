import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CallToAction() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-electric via-[#5a5fff] to-violet px-6 py-20 text-center sm:px-16 sm:py-28">
          <div aria-hidden="true" className="absolute inset-0">
            <div className="absolute -left-24 -top-24 size-96 rounded-full bg-white/25 blur-[100px]" />
            <div className="absolute -bottom-40 right-0 size-[30rem] rounded-full bg-ink/50 blur-[100px]" />
            <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
              {Array.from({ length: 8 }).map((_, i) => (
                <circle key={i} cx="400" cy="460" r={120 + i * 60} fill="none" stroke="white" strokeOpacity={0.5 - i * 0.05} />
              ))}
            </svg>
          </div>
          <h2 className="relative mx-auto max-w-3xl text-4xl font-semibold leading-[1.02] text-white sm:text-6xl">
            Have an Idea? Let&apos;s Build Something Amazing.
          </h2>
          <p className="relative mx-auto mt-6 max-w-xl text-lg text-white/85">
            Tell us what you have in mind. We reply within one working day with honest first thoughts and next steps.
          </p>
          <ButtonLink href="/contact" variant="light" className="relative mt-10">
            Start Your Project
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
