import { Quotes } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/content/home";

const tints = ["bg-tint-blue", "bg-tint-peach", "bg-tint-mint"];

/** Client quotes on pastel cards drifting slowly sideways. Quotes come from content/home.ts. */
export function Testimonials() {
  // Repeat the quotes so the row is long enough to loop without a gap.
  const row = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="section-y overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Testimonials"
          align="center"
          title={
            <>
              In their <span className="accent-word">own words</span>
            </>
          }
        />
      </Container>

      <div className="mask-x mt-16 lg:mt-20">
        <ul className="animate-marquee-slow flex w-max gap-5 pr-5 hover:[animation-play-state:paused]">
          {[...row, ...row].map((t, i) => (
            <li key={i} aria-hidden={i >= testimonials.length} className="w-[22rem] shrink-0 sm:w-[30rem]">
              <figure className={clsx("flex h-full flex-col rounded-[2rem] p-8 sm:p-10", tints[i % tints.length])}>
                <Quotes size={36} weight="fill" className="text-fg/80" aria-hidden="true" />
                <blockquote className="mt-6 flex-1 text-lg leading-relaxed text-fg">{t.quote}</blockquote>
                <figcaption className="mt-10 flex items-center gap-4">
                  <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-fg text-lg font-semibold text-white">
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-semibold text-fg">{t.name}</span>
                    <span className="block text-sm text-fg/60">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
