import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Spotlight } from "@/components/ui/Spotlight";
import { site } from "@/config/site";

const pillars = [
  { title: "Our mission", body: "Turn good ideas into dependable digital products that people enjoy using." },
  { title: "Our vision", body: "To be the technology partner ambitious companies call first, wherever they are in the world." },
  { title: "Our commitment", body: "Quality you can check: tested code, clear documentation and software you fully own." },
];

const traits = ["Senior people on every project", "Weekly working demos", "Plain-language updates", "Code you own"];

/** About: who we are and how we work beside mission, vision and commitment. */
export function About() {
  return (
    <section id="about" className="section-y">
      <Container className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            eyebrow="About us"
            title={
              <>
                A young studio with one promise: <span className="accent-word">we build it properly</span>
              </>
            }
          >
            {site.name} is a software development startup founded in {site.founded}. We are small on purpose, so the
            people who plan your product are the people who build it.
          </SectionHeading>
          <Reveal delay={0.15}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {traits.map((t) => (
                <li key={t} className="flex items-center gap-3 text-fg/85">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-electric/15 text-electric">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
            <ButtonLink href="/about" variant="secondary" className="mt-10" arrow>
              More about us
            </ButtonLink>
          </Reveal>
        </div>

        <dl className="grid gap-4">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <Spotlight className="rounded-[2rem] p-8 sm:p-10">
                <span className="font-mono text-xs text-electric">{String(i + 1).padStart(2, "0")}</span>
                <dt className="display mt-8 text-3xl text-fg sm:text-4xl">{p.title}</dt>
                <dd className="mt-3 text-lg leading-relaxed text-muted">{p.body}</dd>
              </Spotlight>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
