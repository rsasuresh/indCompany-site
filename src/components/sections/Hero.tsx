"use client";

import { ArrowRight } from "lucide-react";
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
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative isolate overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
      {/* One soft, static wash of light and a faint grid, both fading out */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[80%] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_oklab,var(--color-electric)_12%,transparent),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] bg-size-[72px_72px] opacity-50 [mask-image:radial-gradient(55%_45%_at_50%_10%,black,transparent)]" />
      </div>

      <Container className="text-center">
        <motion.p
          {...enter(0)}
          className="glass mx-auto inline-flex items-center gap-2.5 rounded-full px-4 py-1.5 text-xs text-muted sm:text-sm"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-electric" />
          Software studio for web, mobile and AI products
        </motion.p>

        <motion.h1
          {...enter(0.08)}
          className="display mx-auto mt-8 max-w-[14ch] text-[2.9rem] text-fg sm:text-6xl lg:text-[5.25rem]"
        >
          Turning ideas into <span className="serif text-electric">powerful</span> digital solutions.
        </motion.h1>

        <motion.p {...enter(0.18)} className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          We design, build and run software for companies with something new to make: web and mobile apps, AI
          features and SaaS products.
        </motion.p>

        <motion.div {...enter(0.28)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact">
            Start a project
            <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore our services
          </ButtonLink>
        </motion.div>

        <motion.div {...enter(0.4)} ref={panel} className="mx-auto mt-20 max-w-6xl sm:mt-24">
          <motion.div style={{ scale, transformOrigin: "50% 0%" }}>
            <HeroVisual progress={scrollYProgress} />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
