"use client";

import clsx from "clsx";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/content/home";

/** Six steps on a line that draws itself as the reader scrolls. */
export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.6"] });
  const line = scrollYProgress;
  const [reached, setReached] = useState(-1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setReached(Math.floor(v * processSteps.length - 0.02)));

  return (
    <section id="process" className="relative overflow-hidden section-y">
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 size-[60vw] -translate-x-1/2 rounded-full bg-electric/8 blur-[160px]" />
      <Container className="relative">
        <SectionHeading title="Our development process" align="center">
          Six steps, in this order, every time. You always know where your project is and what comes next.
        </SectionHeading>

        <ol ref={ref} className="relative mx-auto mt-24 max-w-5xl">
          {/* track + fill */}
          <span aria-hidden="true" className="absolute bottom-0 left-7 top-0 w-px bg-fg/10 md:left-1/2" />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: line }}
            className="absolute bottom-0 left-7 top-0 w-px origin-top bg-linear-to-b from-electric via-violet to-violet md:left-1/2"
          />

          {processSteps.map((step, i) => {
            const active = i <= reached;
            const right = i % 2 === 1;
            return (
              <li key={step.title} className="relative grid pb-20 last:pb-0 md:grid-cols-2 md:pb-28">
                <span
                  className={clsx(
                    "display absolute left-0 top-0 z-10 grid size-14 place-items-center rounded-full border text-2xl transition-colors duration-1000 md:left-1/2 md:-ml-7",
                    active
                      ? "border-transparent bg-linear-to-br from-electric to-violet text-white shadow-[0_10px_30px_-8px_rgb(80_90_255/0.6)]"
                      : "border-line bg-page text-muted",
                  )}
                >
                  {i + 1}
                </span>
                <div
                  className={clsx(
                    "pl-24 transition-opacity duration-1000 md:pl-0",
                    right ? "md:col-start-2 md:pl-20" : "md:pr-20 md:text-right",
                    active ? "opacity-100" : "opacity-30",
                  )}
                >
                  <h3 className="display text-3xl text-fg sm:text-4xl">{step.title}</h3>
                  <p className={clsx("mt-4 max-w-sm text-lg leading-relaxed text-muted", !right && "md:ml-auto")}>{step.body}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
