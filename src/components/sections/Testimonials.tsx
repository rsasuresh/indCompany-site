import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/home";

/** Client quotes: the first one large in serif, the others as paper cards. Quotes come from content/home.ts. */
export function Testimonials() {
  const [first, ...rest] = testimonials;
  const person = (t: (typeof testimonials)[number], dark = false) => (
    <figcaption className="flex items-center gap-4">
      <span
        aria-hidden="true"
        className={clsx(
          "display grid size-12 place-items-center rounded-full border-[1.5px] text-lg",
          dark ? "border-page bg-lime text-fg" : "border-fg bg-electric text-page",
        )}
      >
        {t.name.charAt(0)}
      </span>
      <span>
        <span className={clsx("block font-medium", dark ? "text-page" : "text-fg")}>{t.name}</span>
        <span className={clsx("block text-sm", dark ? "text-page/60" : "text-muted")}>{t.role}</span>
      </span>
    </figcaption>
  );

  return (
    <section id="testimonials" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              In their <span className="accent-word">own words</span>
            </>
          }
        />

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="h-full">
            <figure className="stage flex h-full flex-col justify-between gap-12 rounded-[1.75rem] p-8 sm:p-12">
              <blockquote className="serif text-3xl leading-[1.2] text-page sm:text-[2.75rem]">
                <span className="text-electric">&ldquo;</span>
                {first.quote}
                <span className="text-electric">&rdquo;</span>
              </blockquote>
              {person(first, true)}
            </figure>
          </Reveal>

          <ul className="grid gap-6">
            {rest.map((t, i) => (
              <li key={i}>
                <Reveal delay={0.08 + i * 0.08} className="h-full">
                  <figure className="card-pop flex h-full flex-col justify-between gap-8 rounded-[1.75rem] p-8">
                    <blockquote className="text-lg leading-relaxed text-fg">&ldquo;{t.quote}&rdquo;</blockquote>
                    {person(t)}
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
