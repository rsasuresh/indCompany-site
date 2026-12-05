import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";

/** Why choose us: the heading stays in view on large screens while six short reasons scroll past. */
export function WhyBento() {
  return (
    <section id="why-us" className="section-y">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionHeading
            eyebrow="Why us"
            title={
              <>
                Why teams <span className="accent-word">choose</span> to work with us
              </>
            }
          >
            Plenty of teams can write code. These are the things clients say they notice when they work with ours.
          </SectionHeading>
        </div>

        <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:gap-y-14">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={(i % 2) * 0.08} className="border-t border-line pt-7">
                <span className="grid size-12 place-items-center rounded-xl bg-electric/[0.08] text-electric">
                  <r.icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-fg">{r.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{r.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
