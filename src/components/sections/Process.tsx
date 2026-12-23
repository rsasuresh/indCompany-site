"use client";

import { Code, Lifebuoy, MagnifyingGlass, PencilRuler, RocketLaunch, ShieldCheck } from "@phosphor-icons/react/ssr";
import clsx from "clsx";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** One icon and tint per step in content/home.ts, in the same order. */
const look = [
  { icon: MagnifyingGlass, tint: "bg-tint-blue" },
  { icon: PencilRuler, tint: "bg-tint-violet" },
  { icon: Code, tint: "bg-tint-mint" },
  { icon: ShieldCheck, tint: "bg-tint-peach" },
  { icon: RocketLaunch, tint: "bg-tint-pink" },
  { icon: Lifebuoy, tint: "bg-tint-blue" },
];

/**
 * The six steps on a vertical timeline. The centre line fills with the accent gradient
 * as the page scrolls; step cards alternate left and right (all on the right on phones).
 */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="process" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="How we work"
          align="center"
          title={
            <>
              Six steps, <span className="accent-word">every time</span>
            </>
          }
        >
          The same order on every project. You always know where your project is and what comes next.
        </SectionHeading>

        <ol ref={ref} className="relative mx-auto mt-16 max-w-5xl lg:mt-24">
          {/* Track and its scroll-driven fill */}
          <div aria-hidden="true" className="absolute bottom-6 left-6 top-6 w-0.5 -translate-x-1/2 rounded-full bg-line md:left-1/2">
            <motion.div style={{ scaleY: fill }} className="h-full w-full origin-top rounded-full bg-gradient-to-b from-electric via-violet to-pink" />
          </div>

          {processSteps.map((step, i) => {
            const { icon: Icon, tint } = look[i % look.length];
            const right = i % 2 === 1;
            return (
              <li
                key={step.title}
                className={clsx(
                  "relative grid grid-cols-[3rem_1fr] gap-5 pb-10 last:pb-0 md:grid-cols-[1fr_3rem_1fr] md:gap-8 md:pb-6",
                  i > 0 && "md:-mt-24",
                )}
              >
                {/* Number marker on the line */}
                <div className="relative z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                  <span className="grid size-12 place-items-center rounded-full border-4 border-white bg-fg font-mono text-sm font-medium text-white shadow-lift">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <Reveal
                  delay={0.05}
                  className={clsx("col-start-2 row-start-1", right ? "md:col-start-3" : "md:col-start-1")}
                >
                  <div className={clsx("group rounded-[2rem] p-7 transition-transform duration-500 ease-out-soft hover:-translate-y-1 sm:p-8", tint)}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="grid size-12 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                        <Icon size={24} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-fg/70">
                        Step {i + 1} of {processSteps.length}
                      </span>
                    </div>
                    <h3 className="mt-8 text-xl font-semibold tracking-tight text-fg sm:text-2xl">{step.title}</h3>
                    <p className="mt-2.5 leading-relaxed text-fg/70">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
