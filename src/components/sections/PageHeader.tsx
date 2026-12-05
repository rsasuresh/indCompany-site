"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ease } from "@/components/ui/Reveal";

/** Shared opening for inner pages: an optional label, the title and a short introduction. */
export function PageHeader({ title, eyebrow, children }: { title: ReactNode; eyebrow?: string; children: ReactNode }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden border-b border-line bg-surface pb-16 pt-36 sm:pb-20 sm:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(50%_60%_at_15%_0%,color-mix(in_oklab,var(--color-electric)_9%,transparent),transparent)]"
      />
      <Container>
        {eyebrow && (
          <motion.div {...enter(0)}>
            <Eyebrow className="mb-6">{eyebrow}</Eyebrow>
          </motion.div>
        )}
        <motion.h1 {...enter(0.06)} className="display max-w-4xl text-[2.6rem] text-fg sm:text-6xl lg:text-[4.5rem]">
          {title}
        </motion.h1>
        <motion.p {...enter(0.16)} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
          {children}
        </motion.p>
      </Container>
    </section>
  );
}
