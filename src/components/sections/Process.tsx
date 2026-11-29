"use client";

import clsx from "clsx";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** Six steps on a line that draws itself as the reader scrolls. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * processSteps.length - 0.02)));

  return (
    <section id="process" className="relative overflow-hidden py-28 sm:py-36">
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 size-[60vw] -translate-x-1/2 rounded-full bg-electric/10 blur-[160px]" />
      <Container className="relative">
        <SectionHeading title="Our development process" align="center">
          Six steps, in this order, every time. You always know where your project is and what comes next.
        </SectionHeading>

        <ol ref={ref} className="relative mx-auto mt-24 max-w-5xl">
          {/* track + fill */}
          <span aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-white/10 md:left-1/2" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: line }}
            className="absolute bottom-0 left-7 top-0 w-px origin-top bg-linear-to-b from-electric via-violet to-violet shadow-[0_0_18px_2px_rgb(120_110_255/0.8)] md:left-1/2"
          />

          {processSteps.map((step, i) => {
            const active = i <= reached;
            const right = i % 2 === 1;
            return (
              <li key={step.title} className="relative grid pb-20 last:pb-0 md:grid-cols-2 md:pb-28">
                <span
                  className={clsx(
                    "display absolute left-0 top-0 z-10 grid size-14 place-items-center rounded-full border text-2xl transition-all duration-700 md:left-1/2 md:-ml-7",
                    active
                      ? "scale-110 border-transparent bg-linear-to-br from-electric to-violet text-white shadow-[0_0_40px_4px_rgb(110_110_255/0.7)]"
                      : "border-line bg-navy text-mist",
                  )}
                >
                  {i + 1}
                </span>
                <div
                  className={clsx(
                    "pl-24 transition-all duration-700 md:pl-0",
                    right ? "md:col-start-2 md:pl-20" : "md:pr-20 md:text-right",
                    active ? "opacity-100" : "translate-y-4 opacity-35",
                  )}
                >
                  <h3 className="display text-4xl text-snow sm:text-5xl">{step.title}</h3>
                  <p className={clsx("mt-4 max-w-sm text-lg leading-relaxed text-mist", !right && "md:ml-auto")}>{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
