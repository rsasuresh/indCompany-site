import { CheckCircle } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const promises = ["Reply within one working day", "Written plan and quote", "No obligation"];

/** Closing call to action: a big rounded panel washed with moving pastel light. */
export function CallToAction() {
  return (
    <section className="section-y">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-line bg-white px-8 py-20 text-center sm:rounded-[3rem] sm:px-16 sm:py-28">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <div className="animate-blob absolute -left-20 -top-24 h-[26rem] w-[26rem] rounded-full bg-tint-violet blur-[70px]" />
              <div className="animate-blob absolute -right-16 top-10 h-[24rem] w-[24rem] rounded-full bg-tint-blue blur-[70px] [animation-delay:-7s]" />
              <div className="animate-blob absolute -bottom-32 left-1/3 h-[24rem] w-[24rem] rounded-full bg-tint-peach blur-[70px] [animation-delay:-12s]" />
            </div>
            <h2 className="display mx-auto max-w-3xl text-4xl text-fg sm:text-6xl lg:text-[4.75rem]">
              Have an idea? <span className="accent-word">Let&apos;s build it.</span>
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-fg/65 sm:text-lg">
              Tell us what you are working on. We will come back with honest first thoughts and clear next steps.
            </p>
            <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
              <ButtonLink href="/contact" size="xl" arrow>
                Start your project
              </ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary" size="xl">
                See our work
              </ButtonLink>
            </div>
            <ul className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 text-fg/70">
              {promises.map((p) => (
                <li key={p} className="flex items-center gap-2">
                  <CheckCircle size={20} weight="fill" className="text-fg" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
