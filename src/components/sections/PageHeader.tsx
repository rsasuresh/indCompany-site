"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ease } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";

/** Shared opening for inner pages: a lit header with an optional label, the title and a short introduction. */
export function PageHeader({ title, eyebrow, children }: { title: ReactNode; eyebrow?: string; children: ReactNode }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-40 sm:pb-28 sm:pt-52">
      <StageLight />
      <Container>
        {eyebrow && (
          <motion.div {...enter(0)}>
            <Eyebrow className="mb-7">{eyebrow}</Eyebrow>
          </motion.div>
        )}
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-20">
          <motion.h1 {...enter(0.06)} className="display text-gradient pb-2 text-[11vw] sm:text-6xl lg:text-[5.25rem]">
            {title}
          </motion.h1>
          <motion.p {...enter(0.2)} className="max-w-md text-lg leading-relaxed text-muted sm:text-xl">
            {children}
          </motion.p>
        </div>
      </Container>
    </section>
  );
}
