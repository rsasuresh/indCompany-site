"use client";

import { motion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { HeroVisual } from "./HeroVisual";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-18">
      {/* Background: slow-moving gradient light over a fading grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-fade absolute inset-0" />
        <div className="animate-drift absolute -left-40 -top-40 size-[640px] rounded-full bg-electric/20 blur-[140px]" />
        <div className="animate-drift absolute -right-52 top-20 size-[560px] rounded-full bg-violet/20 blur-[140px] [animation-delay:-8s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-ink" />
      </div>

      <Container className="relative grid items-center gap-6 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.15fr_1fr] lg:gap-4 lg:pb-24">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease }}
            className="text-gradient pb-2 text-[2.75rem] font-semibold leading-[0.98] sm:text-7xl xl:text-[5.25rem]"
          >
            {site.tagline}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-mist sm:text-xl"
          >
            We design, build and run software for companies with something new to make: web and mobile apps, AI
            features and SaaS products, taken from first sketch to live and growing.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <ButtonLink href="/contact">Get Started</ButtonLink>
            <ButtonLink href="/services" variant="secondary">
              Explore Our Services
            </ButtonLink>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <HeroVisual />
        </motion.div>
      </Container>
    </section>
  );
}
