"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { RiseText } from "@/components/ui/Reveal";

/** Shared full-height opening for inner pages. */
export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative isolate flex min-h-[82svh] items-end overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -top-[30%] left-[5%] size-[55vw] rounded-full bg-electric/15 blur-[150px]" />
        <div className="animate-drift absolute -top-[20%] right-[-10%] size-[45vw] rounded-full bg-violet/15 blur-[150px] [animation-delay:-9s]" />
        <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMin slice">
          {Array.from({ length: 8 }).map((_, i) => (
            <circle key={i} cx="950" cy="-60" r={140 + i * 95} fill="none" stroke="#2f5bff" strokeOpacity={0.22 - i * 0.022} />
          ))}
        </svg>
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-b from-transparent to-page" />
      </div>
      <Container className="pb-20 pt-44 sm:pb-28">
        <RiseText as="h1" immediate delay={0.25} text={title} className="display text-gradient max-w-6xl text-[10.4vw] sm:text-7xl lg:text-[7.02rem]" />
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 max-w-2xl text-xl leading-relaxed text-muted sm:text-2xl"
        >
          {children}
        </motion.p>
      </Container>
    </section>
  );
}
