import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { site } from "@/config/site";
import { stats } from "@/content/home";
import { OrbitVisual } from "./OrbitVisual";

const pillars = [
  { title: "Our mission", body: "Turn good ideas into dependable digital products that people enjoy using." },
  { title: "Our vision", body: "To be the technology partner ambitious companies call first, wherever they are in the world." },
  { title: "Our commitment", body: "Quality you can check: tested code, clear documentation and software you fully own." },
];

/** About section: a scroll-lit statement, the orbit emblem, and mission / vision / commitment. */
export function Manifesto() {
  return (
    <section id="about" className="relative section-y">
      <Container>
        <ScrollWords
          className="display max-w-6xl text-[2.03rem] leading-[1.02] text-fg sm:text-6xl lg:text-[4.49rem]"
          text={`${site.name} is a young software studio with one simple promise: we build it properly. Small on purpose, so the people who plan your product are the people who build it.`}
        />

        <div className="mt-28 grid items-center gap-20 lg:mt-40 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <OrbitVisual />
          </Reveal>
          <div>
            <dl className="space-y-12">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.1}>
                  <dt className="display text-3xl text-fg sm:text-4xl">{p.title}</dt>
                  <dd className="mt-3 max-w-md text-lg leading-relaxed text-muted">{p.body}</dd>
                </Reveal>
              ))}
            </dl>
            <Reveal delay={0.3}>
              <ButtonLink href="/about" variant="secondary" className="mt-14">
                More about us
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <Stats className="mt-28 lg:mt-40" />
      </Container>
    </section>
  );
}

export function Stats({ className }: { className?: string }) {
  return (
    <dl className={`grid gap-y-12 border-t border-line pt-14 sm:grid-cols-3 ${className ?? ""}`}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse">
          <dt className="mt-2 text-lg text-muted">{s.label}</dt>
          <dd className="display text-gradient text-7xl lg:text-[7.02rem]">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
