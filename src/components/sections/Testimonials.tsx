import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/home";

/** Client quotes as cards on a soft grey band. Quotes come from content/home.ts. */
export function Testimonials() {
  return (
    <section id="testimonials" className="p-2 sm:p-3">
      <div className="section-y rounded-[2rem] bg-surface sm:rounded-[2.75rem]">
        <Container>
          <SectionHeading eyebrow="Testimonials" title="What clients say">
            The people we build for, in their own words.
          </SectionHeading>

          <ul className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <li key={i}>
                <Reveal delay={i * 0.08} className="h-full">
                  <figure className="flex h-full flex-col rounded-[2rem] bg-white p-8 sm:p-10">
                    <span aria-hidden="true" className="display text-6xl leading-none text-fg/20">
                      “
                    </span>
                    <blockquote className="mt-2 text-xl leading-relaxed text-fg">{t.quote}</blockquote>
                    <figcaption className="mt-auto flex items-center gap-4 pt-10">
                      <span aria-hidden="true" className="display grid size-12 place-items-center rounded-full bg-fg text-lg text-white">
                        {t.name.charAt(0)}
                      </span>
                      <span>
                        <span className="block font-medium text-fg">{t.name}</span>
                        <span className="block text-muted">{t.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
}
