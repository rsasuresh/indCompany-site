import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";
import { Stats } from "./Stats";

const tints = ["bg-tint-blue", "bg-tint-violet", "bg-tint-mint", "bg-tint-peach", "bg-tint-pink", "bg-soft"];

/** Why choose us: a statement, the key figures, then six reasons laid out with room to breathe. */
export function WhyUs() {
  return (
    <section id="why-us" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Why choose us"
          align="center"
          title={
            <>
              Built for results, so your software <span className="accent-word">earns its keep</span>
            </>
          }
        >
          Plenty of teams can write code. These are the things clients say they notice when they work with ours.
        </SectionHeading>

        <Reveal className="mt-16 lg:mt-20">
          <Stats />
        </Reveal>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r, i) => (
            <li key={r.title}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <div className={`h-full rounded-[2rem] p-8 ${tints[i % tints.length]}`}>
                  <span className="grid size-14 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                    <r.icon size={28} weight="duotone" aria-hidden="true" />
                  </span>
                  <h3 className="mt-10 text-xl font-semibold tracking-tight text-fg">{r.title}</h3>
                  <p className="mt-3 leading-relaxed text-fg/65">{r.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
