"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ease } from "@/components/ui/Reveal";

/** Shared opening for inner pages: a label, an oversized title and a short introduction, over dot paper. */
export function PageHeader({ title, eyebrow, children }: { title: ReactNode; eyebrow?: string; children: ReactNode }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 sm:pb-24 sm:pt-44">
      <div aria-hidden="true" className="bg-dots absolute inset-0 -z-10" />
      <Container>
        {eyebrow && (
          <motion.div {...enter(0)}>
            <Eyebrow className="mb-8">{eyebrow}</Eyebrow>
          </motion.div>
        )}
        <motion.h1 {...enter(0.06)} className="display max-w-5xl text-[13vw] text-fg sm:text-7xl lg:text-[6.5rem]">
          {title}
        </motion.h1>
        <motion.p {...enter(0.2)} className="mt-10 max-w-xl border-l-[3px] border-electric pl-5 text-lg leading-relaxed text-fg/75 sm:text-xl">
          {children}
        </motion.p>
      </Container>
    </section>
  );
}
