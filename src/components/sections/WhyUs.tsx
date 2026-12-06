import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";
import { Stats } from "./Stats";

/** Why choose us: a large statement, three key figures, then the six reasons. */
export function WhyUs() {
  return (
    <section id="why-us" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          title={
            <>
              We build for results, <span className="accent-word">so your software earns its keep</span>
            </>
          }
        >
          Plenty of teams can write code. These are the things clients say they notice when they work with ours.
        </SectionHeading>

        <Reveal className="mt-14 lg:mt-20">
          <Stats />
        </Reveal>

        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={(i % 3) * 0.06}>
                <div className="border-t border-line py-9">
                  <r.icon size={26} strokeWidth={1.5} aria-hidden="true" />
                  <h3 className="display mt-6 text-2xl text-fg">{r.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-muted">{r.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
