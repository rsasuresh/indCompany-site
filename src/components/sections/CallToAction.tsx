import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";

/** Closing call to action: one blue panel with a lighter glow at the top. */
export function CallToAction() {
  return (
    <section className="section-b">
      <Container>
        <Reveal>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-electric px-6 [--accent-word:#bfdbfe] py-20 text-center sm:rounded-[2.5rem] sm:px-16 sm:py-28">
            <div aria-hidden="true" className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_-10%,rgb(255_255_255/0.22),transparent),linear-gradient(135deg,transparent,color-mix(in_oklab,var(--color-fg)_45%,transparent))]" />
              <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-size-[64px_64px] [mask-image:radial-gradient(70%_60%_at_50%_100%,black,transparent)]" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-white/75">Let&apos;s talk</p>
            <h2 className="display mx-auto mt-5 max-w-[16ch] text-[2.4rem] text-white sm:text-6xl lg:text-[4.25rem]">
              Have an idea? Let&apos;s build something <span className="accent-word">amazing.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-white/85">
              Tell us what you have in mind. We reply within one working day with honest first thoughts and next steps.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <ButtonLink href="/contact" variant="light">
                Start your project
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
              <a href={`mailto:${site.email}`} className="text-[0.95rem] text-white/85 underline-offset-4 transition-colors hover:text-white hover:underline">
                or email {site.email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
