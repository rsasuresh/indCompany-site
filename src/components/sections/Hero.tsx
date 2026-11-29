"use client";

import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { RiseText } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { HeroScene } from "./HeroScene";

const ease = [0.22, 1, 0.36, 1] as const;

/** The three beats of the scroll story, matched to the particle shapes in HeroScene. */
const beats = [
  { range: [0.2, 0.26, 0.4, 0.46], title: "It starts as a cloud of ideas.", body: "Half-formed, scattered, full of promise. We start by listening." },
  { range: [0.48, 0.54, 0.66, 0.72], title: "We give it shape.", body: "Research, design and a plan turn the cloud into something you can point at." },
  { range: [0.76, 0.84, 0.99, 1], hold: true, title: "Then we build it, layer by layer.", body: "Design, code, tests, launch. A real product, live and growing." },
];

/**
 * Pinned, scroll-driven hero. The section is several screens tall; its content
 * stays fixed in view while scroll position drives the 3D scene and captions.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => (progress.current = v));

  const titleOpacity = useTransform(scrollYProgress, [0.05, 0.16], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0.05, 0.18], [1, 0.86]);
  const titleY = useTransform(scrollYProgress, [0.05, 0.18], [0, -80]);
  const titleEvents = useTransform(scrollYProgress, (v) => (v > 0.12 ? "none" : "auto"));
  const hintOpacity = useTransform(scrollYProgress, [0.04, 0.08], [1, 0]);
  const barScale = useTransform(scrollYProgress, [0.16, 1], [0, 1]);
  const barOpacity = useTransform(scrollYProgress, [0.14, 0.2], [0, 1]);

  return (
    <section ref={ref} className="relative h-[420svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Backdrop that shows through (and instead of) the WebGL canvas */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="animate-drift absolute -left-[10%] top-[-20%] size-[55vw] rounded-full bg-electric/12 blur-[150px]" />
          <div className="animate-drift absolute -right-[12%] bottom-[-25%] size-[50vw] rounded-full bg-violet/12 blur-[150px] [animation-delay:-9s]" />
        </div>

        <HeroScene progress={progress} />

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_48%,rgb(255_255_255/0.85),transparent_75%)]" style={{ opacity: 1 }} />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-page" />

        {/* Opening frame */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale, y: titleY, pointerEvents: titleEvents }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center px-5 pb-10 pt-20 text-center"
        >
          <RiseText
            as="h1"
            immediate
            delay={0.2}
            text={site.tagline}
            className="display text-gradient max-w-[15.5ch] text-[12vw] sm:text-[4.68rem] lg:text-[5.85rem] 2xl:text-[7.02rem]"
          />
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            We design, build and run software for companies with something new to make: web and mobile apps, AI
            features and SaaS products.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.05, ease }}
            className="mt-10 flex flex-col items-center gap-3 sm:flex-row"
          >
            <Magnetic>
              <ButtonLink href="/contact">Get Started</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/services" variant="secondary">
                Explore Our Services
              </ButtonLink>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Scroll story captions */}
        {beats.map((beat) => (
          <Beat key={beat.title} progress={scrollYProgress} {...beat} />
        ))}

        {/* Progress through the story */}
        <motion.div aria-hidden="true" style={{ opacity: barOpacity }} className="absolute bottom-10 left-1/2 h-px w-40 -translate-x-1/2 bg-fg/15">
          <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-linear-to-r from-electric to-violet" />
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: hintOpacity }}
          className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-sm text-muted [@media(min-height:860px)]:flex"
        >
          Scroll to watch an idea take shape
          <span className="relative h-8 w-px overflow-hidden bg-fg/15">
            <motion.span
              className="absolute inset-x-0 top-0 h-4 bg-fg"
              animate={{ y: [-16, 40] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      </div>
    </section>
  );
}

function Beat({ progress, range, title, body, hold }: { progress: MotionValue<number>; range: number[]; title: string; body: string; hold?: boolean }) {
  // The last beat stays on screen until the section scrolls away.
  const opacity = useTransform(progress, range, [0, 1, 1, hold ? 1 : 0]);
  const y = useTransform(progress, range, [50, 0, 0, hold ? 0 : -50]);
  return (
    <motion.div style={{ opacity, y }} className="pointer-events-none absolute inset-x-0 bottom-[11svh] z-10 px-6 text-center sm:bottom-[12svh]">
      <p className="display mx-auto max-w-4xl text-3xl text-fg sm:text-5xl lg:text-6xl">{title}</p>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">{body}</p>
    </motion.div>
  );
}
