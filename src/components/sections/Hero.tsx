"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ease, RiseText } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { HeroPanel } from "./HeroPanel";

/**
 * Hero: headline, supporting text, two actions, and a product window that
 * starts tipped back in 3D and settles flat as the visitor scrolls.
 */
export function Hero() {
  const panel = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: panel, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pb-24 pt-40 sm:pb-32 sm:pt-52">
      {/* Soft, slow-moving light */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-drift absolute -left-[10%] -top-[25%] size-[60vw] rounded-full bg-electric/14 blur-[150px]" />
        <div className="animate-drift absolute -right-[12%] top-[5%] size-[50vw] rounded-full bg-violet/14 blur-[150px] [animation-delay:-12s]" />
      </div>

      <Container className="relative text-center">
        <RiseText
          as="h1"
          immediate
          delay={0.1}
          text={site.tagline}
          className="display text-gradient mx-auto max-w-[16ch] pb-2 text-[11.5vw] sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]"
        />
        <motion.p {...enter(0.3)} className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          We design, build and run software for companies with something new to make: web and mobile apps, AI
          features and SaaS products.
        </motion.p>
        <motion.div {...enter(0.45)} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact">Get Started</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore Our Services
          </ButtonLink>
        </motion.div>

        <motion.div {...enter(0.6)} ref={panel} className="mx-auto mt-20 max-w-6xl sm:mt-28" style={{ perspective: 1800 }}>
          <motion.div style={{ rotateX, scale, transformOrigin: "50% 0%" }}>
            <HeroPanel />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
