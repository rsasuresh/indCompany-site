"use client";

import { useScroll } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";
import { HeroVisual } from "./HeroVisual";

const pillars = [
  { title: "Our mission", body: "Turn good ideas into dependable digital products that people enjoy using." },
  { title: "Our vision", body: "To be the technology partner ambitious companies call first, wherever they are in the world." },
  { title: "Our commitment", body: "Quality you can check: tested code, clear documentation and software you fully own." },
];

const traits = ["Senior people on every project", "Weekly working demos", "Plain-language updates", "Code you own"];

/** About: who we are, the artwork of what we do, then mission, vision and commitment. */
export function About() {
  const art = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: art, offset: ["start end", "center center"] });

  return (
    <section id="about" className="section-y">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-20">
          <SectionHeading
            eyebrow="About us"
            title={
              <>
                A young studio with one promise: <span className="accent-word">we build it properly</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-muted">
              {site.name} is a software development startup founded in {site.founded}. We are small on purpose, so the
              people who plan your product are the people who build it.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {traits.map((t) => (
                <li key={t} className="rounded-full bg-surface px-4 py-2 text-sm font-medium text-fg">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-14 lg:mt-20">
          <div ref={art}>
            <HeroVisual progress={scrollYProgress} />
          </div>
        </Reveal>

        <dl className="mt-6 grid gap-4 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06} className="h-full">
              <div className="h-full rounded-[2rem] bg-surface p-8 sm:p-10">
                <dt className="display text-3xl text-fg">{p.title}</dt>
                <dd className="mt-4 text-lg leading-relaxed text-muted">{p.body}</dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <Reveal className="mt-12 flex justify-center">
          <ButtonLink href="/about" variant="secondary" arrow>
            More about us
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
