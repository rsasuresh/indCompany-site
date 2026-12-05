import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { stats } from "@/content/home";

const pillars = [
  { title: "Our mission", body: "Turn good ideas into dependable digital products that people enjoy using." },
  { title: "Our vision", body: "To be the technology partner ambitious companies call first, wherever they are in the world." },
  { title: "Our commitment", body: "Quality you can check: tested code, clear documentation and software you fully own." },
];

/** About section: a short statement, mission / vision / commitment, and the numbers. */
export function Manifesto() {
  return (
    <section id="about" className="section-y">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Eyebrow>About us</Eyebrow>
          </Reveal>
          <div className="lg:col-span-8">
            <Reveal>
              <p className="display text-[1.85rem] leading-[1.18] text-fg sm:text-4xl sm:leading-[1.15] lg:text-[2.6rem]">
                {site.name} is a young software studio with one simple promise:{" "}
                <span className="accent-word">we build it properly.</span>{" "}
                <span className="text-muted">
                  Small on purpose, so the people who plan your product are the people who build it.
                </span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <ButtonLink href="/about" variant="secondary" className="mt-10">
                More about us
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </ButtonLink>
            </Reveal>
          </div>
        </div>

        <dl className="mt-20 grid gap-x-10 gap-y-10 sm:grid-cols-3 lg:mt-28">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="border-t border-line pt-6">
              <dt className="text-lg font-medium text-fg">{p.title}</dt>
              <dd className="mt-2 max-w-xs leading-relaxed text-muted">{p.body}</dd>
            </Reveal>
          ))}
        </dl>

        <Stats className="mt-16 lg:mt-20" />
      </Container>
    </section>
  );
}

export function Stats({ className }: { className?: string }) {
  return (
    <dl className={`grid gap-4 sm:grid-cols-3 ${className ?? ""}`}>
      {stats.map((s) => (
        <div key={s.label} className="card flex flex-col-reverse rounded-2xl border-t-4 border-t-electric p-8">
          <dt className="mt-2 text-muted">{s.label}</dt>
          <dd className="display text-5xl text-electric lg:text-6xl">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
