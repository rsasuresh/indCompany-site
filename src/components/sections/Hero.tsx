"use client";

import { ArrowRight, Check } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ease } from "@/components/ui/Reveal";
import { HeroVisual } from "./HeroVisual";

/**
 * Hero: a short status line, the headline, supporting text, two actions,
 * and an artwork panel whose cards drift gently with the scroll.
 */
export function Hero() {
  const panel = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden border-b border-line pb-20 pt-32 sm:pb-24 sm:pt-40">
      {/* A soft blue wash in the top-right corner, nothing more */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_85%_10%,color-mix(in_oklab,var(--color-electric)_9%,transparent),transparent),linear-gradient(to_bottom,white,var(--color-surface))]" />

      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div>
          <motion.p
            {...enter(0)}
            className="inline-flex items-center gap-2 rounded-full border border-electric/15 bg-electric/[0.06] px-3.5 py-1.5 text-sm font-medium text-electric"
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-electric" />
            Software studio for web, mobile and AI products
          </motion.p>

          <motion.h1 {...enter(0.08)} className="display mt-7 max-w-[15ch] text-[2.75rem] text-fg sm:text-6xl lg:text-[4.1rem]">
            Turning ideas into <span className="accent-word">powerful</span> digital solutions.
          </motion.h1>

          <motion.p {...enter(0.18)} className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            We design, build and run software for companies with something new to make: web and mobile apps, AI
            features and SaaS products.
          </motion.p>

          <motion.div {...enter(0.28)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">
              Start a project
              <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore our services
            </ButtonLink>
          </motion.div>

          <motion.ul {...enter(0.36)} className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {["Tested, documented code", "You own the software", "Reply within one working day"].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check size={16} strokeWidth={2.5} className="text-electric" aria-hidden="true" />
                {point}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div {...enter(0.3)} ref={panel}>
          <motion.div style={{ scale, transformOrigin: "50% 50%" }}>
            <HeroVisual progress={scrollYProgress} compact />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
