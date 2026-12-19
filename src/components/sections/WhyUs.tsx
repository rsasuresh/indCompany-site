import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";
import { Stats } from "./Stats";

/** Why choose us: a large statement, the key figures, then the six reasons. */
export function WhyUs() {
  return (
    <section id="why-us" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title={
            <>
              We build for results, so your software <span className="accent-word">earns its keep</span>
            </>
          }
        >
          Plenty of teams can write code. These are the things clients say they notice when they work with ours.
        </SectionHeading>

        <Reveal className="mt-14 lg:mt-20">
          <Stats />
        </Reveal>

        <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={(i % 3) * 0.06}>
                <span className="grid size-12 place-items-center rounded-xl border-[1.5px] border-fg bg-lime text-fg shadow-[3px_3px_0_0_var(--color-fg)]">
                  <r.icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-medium tracking-tight text-fg">{r.title}</h3>
                <p className="mt-2.5 text-lg leading-relaxed text-muted">{r.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
