import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

/** Closing call to action: one dark panel with a soft glow at the bottom edge. */
export function CallToAction() {
  return (
    <section className="section-b">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-fg px-6 py-20 text-center sm:rounded-[2.5rem] sm:px-16 sm:py-28">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(55%_70%_at_50%_115%,color-mix(in_oklab,var(--color-electric)_55%,transparent),transparent)]" />
              <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_100%,black,transparent)]" />
            </div>

            <p className="text-sm font-medium text-white/55">Let&apos;s talk</p>
            <h2 className="display mx-auto mt-5 max-w-[16ch] text-[2.4rem] text-white sm:text-6xl lg:text-[4.25rem]">
              Have an idea? Let&apos;s build something <span className="serif">amazing.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/70">
              Tell us what you have in mind. We reply within one working day with honest first thoughts and next steps.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <ButtonLink href="/contact" variant="light">
                Start your project
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
              <a href={`mailto:${site.email}`} className="text-[0.95rem] text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">
                or email {site.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
