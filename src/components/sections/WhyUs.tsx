import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Spotlight } from "@/components/ui/Spotlight";
import { reasons } from "@/content/home";
import { Stats } from "./Stats";

/** Why choose us: a large statement, then a bento grid of the key figures and the six reasons. */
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

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-3">
            <Spotlight className="relative h-full overflow-hidden rounded-[2rem] p-8 sm:p-10">
              <div aria-hidden="true" className="absolute -right-24 -top-24 -z-10 size-72 rounded-full bg-glow/30 blur-[80px]" />
              <p className="label-mono text-fg/45">By the numbers</p>
              <Stats stacked className="mt-10" />
            </Spotlight>
          </Reveal>

          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 2) * 0.06} className="h-full">
              <Spotlight className="h-full rounded-[2rem] p-8">
                <span className="grid size-11 place-items-center rounded-xl border border-line bg-linear-to-b from-fg/10 to-fg/[0.02] text-electric shadow-[inset_0_1px_0_rgb(255_255_255/0.1)]">
                  <r.icon size={20} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-medium tracking-tight text-fg">{r.title}</h3>
                <p className="mt-2.5 leading-relaxed text-muted">{r.body}</p>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
