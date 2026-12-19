"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ease } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";

/**
 * Hero: an oversized headline across the page, the introduction and actions on the left,
 * and a fanned stack of real project screens on the right that spreads as the page scrolls.
 */
export function Hero() {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const spread = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const xBack = useTransform(spread, (v) => `${-8 - v * 10}%`);
  const xFront = useTransform(spread, (v) => `${8 + v * 10}%`);

  // The last two words of the tagline are set in the serif accent.
  const words = site.tagline.split(" ");
  const lead = words.slice(0, -2).join(" ");
  const tail = words.slice(-2).join(" ");

  const shots = projects.filter((p) => p.image).slice(0, 3);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pb-6 pt-32 sm:pt-40">
      <div aria-hidden="true" className="bg-dots absolute inset-x-0 top-0 -z-10 h-[46rem]" />

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <motion.p {...enter(0)} className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-fg">
            <span className="size-1.5 rounded-full bg-fg" />
            Software studio
          </span>
          <span>{site.address.locality}, {site.address.country}</span>
          <span aria-hidden="true">/</span>
          <span>Since {site.founded}</span>
        </motion.p>

        <motion.h1 {...enter(0.08)} className="display mt-8 max-w-[14ch] text-[15vw] text-fg sm:text-[5.5rem] lg:max-w-none lg:text-[7.5rem] xl:text-[8.75rem]">
          {lead} <span className="accent-word pr-2">{tail}</span>
        </motion.h1>

        <div className="mt-12 grid items-start gap-14 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <motion.div {...enter(0.2)}>
            <p className="max-w-md text-xl leading-relaxed text-fg/75">
              We design, build and run software for companies with something new to make, from the first sketch to
              live and growing.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" arrow>
                Start a project
              </ButtonLink>
              <ButtonLink href="/portfolio" variant="secondary">
                See our work
              </ButtonLink>
            </div>

            <ul className="mt-12 flex flex-wrap gap-2">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-fg/80 transition-colors hover:border-fg hover:text-fg"
                  >
                    <s.icon size={14} aria-hidden="true" className="text-electric" />
                    {s.title.replace(/ (Development|Solutions)$/, "")}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Fanned stack of project screens */}
          <motion.div {...enter(0.3)} className="relative mx-auto aspect-[5/4] w-full max-w-xl lg:max-w-none">
            {shots.map((p, i) => {
              const style =
                i === 0
                  ? { x: xBack, rotate: -7, zIndex: 1 }
                  : i === 2
                    ? { x: xFront, rotate: 6, zIndex: 2 }
                    : { rotate: 0, zIndex: 3 };
              return (
                <motion.figure
                  key={p.slug}
                  style={style}
                  className="absolute inset-x-[12%] top-[6%] overflow-hidden rounded-2xl border-[1.5px] border-fg bg-surface shadow-[6px_6px_0_0_var(--color-fg)]"
                >
                  <div className="flex items-center gap-1.5 border-b-[1.5px] border-fg bg-page px-3 py-2">
                    <span className="size-2 rounded-full bg-fg/25" />
                    <span className="size-2 rounded-full bg-fg/25" />
                    <span className="size-2 rounded-full bg-fg/25" />
                    <span className="label-mono ml-2 text-[0.65rem] text-muted">{p.title}</span>
                  </div>
                  <div className="relative aspect-[4/3]">
                    <Image src={p.image!} alt={`${p.title} interface`} fill priority={i === 1} sizes="(min-width: 1024px) 40vw, 80vw" className="object-cover object-top" />
                  </div>
                </motion.figure>
              );
            })}

            {/* Sticker */}
            <span
              style={{ "--r": "-8deg" } as React.CSSProperties}
              className="animate-float absolute -left-2 bottom-[8%] z-10 rounded-full border-[1.5px] border-fg bg-lime px-4 py-2 text-sm font-semibold text-fg shadow-[3px_3px_0_0_var(--color-fg)] sm:left-[2%]"
            >
              Web · Mobile · AI ✦
            </span>

            {/* Spinning badge */}
            <Link
              href="/contact"
              aria-label="Start a project"
              className="group absolute -right-2 -top-6 z-10 grid size-28 place-items-center rounded-full bg-electric text-page shadow-[4px_4px_0_0_var(--color-fg)] transition-transform duration-500 hover:scale-105 sm:right-[2%] sm:size-32"
            >
              <svg viewBox="0 0 100 100" aria-hidden="true" className="animate-spin-slow absolute inset-0 size-full">
                <defs>
                  <path id="badge-circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" />
                </defs>
                <text className="fill-current font-mono text-[8.5px] uppercase">
                  {/* textLength = the circle's circumference (2πr, r = 36), so the words meet exactly */}
                  <textPath href="#badge-circle" textLength="224" lengthAdjust="spacing">
                    Start a project · Start a project ·
                  </textPath>
                </text>
              </svg>
              <ArrowUpRight size={28} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
