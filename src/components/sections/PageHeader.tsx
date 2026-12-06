"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ease } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";

/** Shared opening for inner pages: a dark panel with an optional label, the title and a short introduction. */
export function PageHeader({ title, eyebrow, children }: { title: ReactNode; eyebrow?: string; children: ReactNode }) {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="p-2 sm:p-3">
      <div className="stage flex min-h-[34rem] flex-col justify-end px-6 pb-10 pt-36 [--accent-word:rgb(255_255_255/0.5)] sm:min-h-[38rem] sm:px-12 sm:pb-14">
        <StageLight />
        {eyebrow && (
          <motion.div {...enter(0)}>
            <Eyebrow tone="dark" className="mb-7">
              {eyebrow}
            </Eyebrow>
          </motion.div>
        )}
        <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:gap-20">
          <motion.h1 {...enter(0.06)} className="display text-[11vw] sm:text-6xl lg:text-[5.25rem]">
            {title}
          </motion.h1>
          <motion.p {...enter(0.2)} className="max-w-md text-lg leading-relaxed text-white/70 sm:text-xl">
            {children}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
