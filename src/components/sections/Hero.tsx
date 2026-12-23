"use client";

import { ArrowDown, Star } from "@phosphor-icons/react/ssr";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ease } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { clients } from "@/content/home";
import { projects } from "@/content/projects";

/** What we build, cycled in the line under the headline. */
const kinds = ["web apps", "mobile apps", "AI features", "SaaS products"];

/**
 * Hero: an oversized headline with a strip of project thumbnails set inline,
 * a line that cycles through what we build, and an endless row of project screens.
 */
export function Hero() {
  const [kind, setKind] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setKind((k) => (k + 1) % kinds.length), 2200);
    return () => clearInterval(t);
  }, []);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  const shots = projects.filter((p) => p.image);
  const thumbs = shots.slice(0, 3);

  return (
    <section className="relative isolate overflow-hidden pt-36 sm:pt-44">
      {/* Soft pastel light behind the headline */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[52rem]">
        <div className="animate-blob absolute left-[8%] top-10 h-[26rem] w-[26rem] rounded-full bg-tint-violet blur-[80px]" />
        <div className="animate-blob absolute right-[6%] top-24 h-[24rem] w-[24rem] rounded-full bg-tint-blue blur-[80px] [animation-delay:-6s]" />
        <div className="animate-blob absolute left-[38%] top-64 h-[20rem] w-[20rem] rounded-full bg-tint-peach blur-[80px] [animation-delay:-11s]" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 text-center sm:px-10">
        <motion.p
          {...enter(0)}
          className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-1.5 pr-4 text-sm text-fg/80 shadow-soft backdrop-blur"
        >
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-fg px-2.5 py-0.5 text-xs font-medium text-white">
            <Star size={11} weight="fill" aria-hidden="true" />
            Since {site.founded}
          </span>
          <span className="whitespace-nowrap">
            Software studio in {site.address.locality}
            <span className="max-sm:hidden">, {site.address.country}</span>
          </span>
        </motion.p>

        <motion.h1 {...enter(0.08)} className="display mx-auto mt-10 max-w-6xl text-[10.5vw] text-fg sm:text-[4.25rem] lg:text-[5.5rem]">
          Turning ideas
          {/* Inline strip of project thumbnails */}
          <span aria-hidden="true" className="mx-[0.12em] inline-flex h-[0.78em] translate-y-[0.06em] items-center -space-x-[0.22em] align-baseline">
            {thumbs.map((p, i) => (
              <span
                key={p.slug}
                style={{ rotate: `${(i - 1) * 6}deg` }}
                className="relative inline-block h-full aspect-[4/3] overflow-hidden rounded-[0.16em] border-[0.035em] border-white bg-soft shadow-lift"
              >
                <Image src={p.image!} alt="" fill sizes="160px" priority className="object-cover object-top" />
              </span>
            ))}
          </span>
          into powerful digital <span className="accent-word">solutions.</span>
        </motion.h1>

        <motion.p {...enter(0.18)} className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          We design, build and run{" "}
          <span className="relative inline-grid h-[1.5em] overflow-hidden align-bottom font-medium text-fg">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={kinds[kind]}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-100%", opacity: 0 }}
                transition={{ duration: 0.5, ease }}
                className="col-start-1 row-start-1 whitespace-nowrap underline decoration-electric/40 decoration-2 underline-offset-4"
              >
                {kinds[kind]}
              </motion.span>
            </AnimatePresence>
          </span>{" "}
          for growing companies, from the first sketch to live and growing.
        </motion.p>

        <motion.div {...enter(0.26)} className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/contact" size="xl" arrow>
            Start a project
          </ButtonLink>
          <ButtonLink href="/portfolio" variant="secondary" size="xl">
            See our work
          </ButtonLink>
        </motion.div>
      </div>

      {/* Endless row of project screens */}
      <motion.div {...enter(0.4)} className="mask-x relative mt-20 overflow-hidden sm:mt-24">
        <ul className="animate-marquee-slow flex w-max gap-5 pr-5 hover:[animation-play-state:paused]">
          {[...shots, ...shots].map((p, i) => (
            <li key={`${p.slug}-${i}`} aria-hidden={i >= shots.length} className="group w-[19rem] shrink-0 sm:w-[26rem]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line bg-soft shadow-soft">
                <Image
                  src={p.image!}
                  alt={i < shots.length ? `${p.title} interface` : ""}
                  fill
                  sizes="(min-width: 640px) 26rem, 19rem"
                  className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]"
                />
                <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-sm font-medium text-fg shadow-soft backdrop-blur">
                  {p.title} <span className="text-muted">· {p.category}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Clients */}
      <div className="mx-auto mt-20 flex w-full max-w-7xl flex-col items-center gap-6 px-6 sm:mt-24 sm:flex-row sm:justify-between sm:px-10">
        <p className="flex items-center gap-2 text-sm text-muted">
          <ArrowDown size={14} weight="bold" aria-hidden="true" />
          Trusted by teams at
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
          {clients.map((c) => (
            <li key={c} className="text-xl font-semibold tracking-tight text-fg/30 transition-colors hover:text-fg">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
