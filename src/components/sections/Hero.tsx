"use client";

import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ease } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";
import { site } from "@/config/site";
import { services } from "@/content/services";
import { HeroVisual } from "./HeroVisual";

/**
 * Hero: a centred headline under a beam of light, the two main actions,
 * quick facts, and the product artwork, which tilts upright as the page scrolls.
 */
export function Hero() {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 18, filter: "blur(8px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
    transition: { duration: 1.1, delay, ease },
  });

  const art = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: art, offset: ["start end", "center center"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);

  // The last two words of the tagline take the signature gradient.
  const words = site.tagline.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");

  const facts = [
    `Founded ${site.founded}`,
    `Based in ${site.address.locality}`,
    `${services.length} services, one team`,
  ];

  return (
    <section className="relative isolate overflow-hidden pb-[var(--spacing-section)] pt-36 sm:pt-44">
      <StageLight />

      <div className="mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:px-8">
        <motion.div {...enter(0)}>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-3 rounded-full border border-line bg-fg/[0.04] py-1.5 pl-1.5 pr-4 text-sm text-muted backdrop-blur-md transition-colors hover:border-fg/20 hover:text-fg"
          >
            <span className="rounded-full bg-linear-to-r from-violet to-electric px-2.5 py-0.5 text-xs font-semibold text-white">
              New
            </span>
            See our latest projects
            <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1 {...enter(0.1)} className="display mt-8 pb-2 text-[12.5vw] leading-[0.98] sm:text-7xl lg:text-[5.75rem] xl:text-[6.5rem]">
          <span className="text-gradient">{lead} </span>
          <span className="accent-word">{tail}</span>
        </motion.h1>

        <motion.p {...enter(0.25)} className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          We design, build and run software for companies with something new to make, from the first sketch to live
          and growing.
        </motion.p>

        <motion.div {...enter(0.35)} className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href="/contact" arrow>
            Start a project
          </ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Explore our services
          </ButtonLink>
        </motion.div>

        <motion.ul {...enter(0.45)} className="label-mono mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-fg/45">
          {facts.map((f, i) => (
            <li key={f} className="flex items-center gap-6">
              {i > 0 && <span aria-hidden="true" className="size-1 rounded-full bg-fg/25" />}
              {f}
            </li>
          ))}
        </motion.ul>
      </div>

      <motion.div {...enter(0.55)} className="mx-auto mt-16 max-w-6xl px-5 sm:mt-24 sm:px-8 [perspective:1600px]">
        <motion.div ref={art} style={{ rotateX, scale, transformOrigin: "50% 0%" }} className="relative">
          {/* glow under the artwork */}
          <div aria-hidden="true" className="absolute -inset-x-10 -top-10 bottom-1/3 -z-10 rounded-full bg-glow/30 blur-[90px]" />
          <HeroVisual progress={scrollYProgress} />
        </motion.div>
      </motion.div>
    </section>
  );
}
