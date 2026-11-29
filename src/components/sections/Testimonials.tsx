"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { RiseText } from "@/components/ui/Reveal";
import { testimonials } from "@/content/home";

const DURATION = 7000;

/** One oversized quote at a time. Advances on its own; pauses on hover or focus. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setIndex((i) => (i + 1) % testimonials.length), DURATION);
    return () => clearTimeout(id);
  }, [index, paused]);

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden section-y"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div aria-hidden="true" className="animate-drift absolute left-1/2 top-1/4 size-[55vw] -translate-x-1/2 rounded-full bg-violet/10 blur-[160px]" />
      <span aria-hidden="true" className="display text-outline pointer-events-none absolute -top-10 right-[4vw] select-none text-[30.4vw] leading-none opacity-60">
        ”
      </span>

      <Container className="relative">
        <RiseText text="What clients say" className="text-lg font-normal tracking-normal text-muted [font-family:var(--font-sans)]" />

        <div className="mt-10 min-h-[22rem] sm:min-h-[26rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 40, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(12px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="display max-w-6xl text-[1.87rem] leading-[1.04] text-fg sm:text-5xl lg:text-6xl">“{t.quote}”</blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span aria-hidden="true" className="display grid size-14 place-items-center rounded-full bg-linear-to-br from-electric to-violet text-2xl text-white">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-lg font-medium text-fg">{t.name}</span>
                  <span className="block text-muted">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-3">
          {testimonials.map((item, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-label={`Show quote from ${item.role}`}
                onClick={() => setIndex(i)}
                className={clsx("group w-full pt-5 text-left transition-colors", i === index ? "text-fg" : "text-muted hover:text-fg")}
              >
                <span className="relative mb-5 block h-px bg-fg/15">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-linear-to-r from-electric to-violet"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.02 : 1 }}
                      transition={{ duration: paused ? 0.3 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span className="block font-medium">{item.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
