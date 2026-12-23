"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ease } from "@/components/ui/Reveal";

/** Shared opening for inner pages: a label, an oversized title and a short introduction, over soft pastel light. */
export function PageHeader({ title, eyebrow, children }: { title: ReactNode; eyebrow?: string; children: ReactNode }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-40 sm:pb-28 sm:pt-52">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-blob absolute -top-20 right-[5%] h-[28rem] w-[28rem] rounded-full bg-tint-violet blur-[80px]" />
        <div className="animate-blob absolute right-[30%] top-10 h-[22rem] w-[22rem] rounded-full bg-tint-blue blur-[80px] [animation-delay:-8s]" />
      </div>
      <Container>
        {eyebrow && (
          <motion.div {...enter(0)}>
            <Eyebrow className="mb-10">{eyebrow}</Eyebrow>
          </motion.div>
        )}
        <motion.h1 {...enter(0.06)} className="display max-w-5xl text-[10vw] text-fg sm:text-6xl lg:text-[5rem]">
          {title}
        </motion.h1>
        <motion.p {...enter(0.16)} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          {children}
        </motion.p>
      </Container>
    </section>
  );
}
