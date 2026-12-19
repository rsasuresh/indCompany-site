import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Spotlight } from "@/components/ui/Spotlight";
import { testimonials } from "@/content/home";

/** Client quotes as glowing cards. Quotes come from content/home.ts. */
export function Testimonials() {
  return (
    <section id="testimonials" className="section-y relative isolate">
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 -z-10 h-[30rem] w-[60rem] max-w-full -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-glow/15 blur-[120px]" />
      <Container>
        <SectionHeading eyebrow="Testimonials" align="center" title={<>What clients <span className="accent-word">say</span></>}>
          The people we build for, in their own words.
        </SectionHeading>

        <ul className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <li key={i} className={i === 1 ? "lg:translate-y-8" : undefined}>
              <Reveal delay={i * 0.08} className="h-full">
                <Spotlight className="h-full rounded-[2rem]">
                  <figure className="flex h-full flex-col p-8 sm:p-10">
                    <span aria-hidden="true" className="display accent-word h-10 w-fit text-7xl leading-none">
                      &ldquo;
                    </span>
                    <blockquote className="mb-10 mt-4 text-xl leading-relaxed text-fg/90">{t.quote}</blockquote>
                    <figcaption className="mt-auto flex items-center gap-4 border-t border-line pt-6">
                      <span aria-hidden="true" className="display grid size-11 place-items-center rounded-full bg-linear-to-br from-violet to-cyan text-lg text-white">
                        {t.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-medium text-fg">{t.name}</span>
                        <span className="block text-sm text-muted">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Spotlight>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
