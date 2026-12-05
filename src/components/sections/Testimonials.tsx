"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
      className="section-y"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Container>
        <Eyebrow>What clients say</Eyebrow>

        <div className="mt-8 min-h-[19rem] sm:min-h-[17rem] lg:min-h-[15rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <blockquote className="display max-w-4xl text-[1.7rem] leading-[1.22] text-fg sm:text-4xl sm:leading-[1.2] lg:text-[2.6rem]">“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-electric text-lg font-semibold text-white">
                  {t.name.charAt(0)}
                </span>
                <span>
                  <span className="block font-medium text-fg">{t.name}</span>
                  <span className="block text-sm text-muted">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {testimonials.map((item, i) => (
            <li key={i}>
              <button
                type="button"
                aria-pressed={i === index}
                aria-label={`Show quote from ${item.role}`}
                onClick={() => setIndex(i)}
                className={clsx("group w-full pt-5 text-left transition-colors", i === index ? "text-fg" : "text-muted hover:text-fg")}
              >
                <span className="relative mb-5 block h-1 overflow-hidden rounded-full bg-fg/10">
                  {i === index && (
                    <motion.span
                      key={`${index}-${paused}`}
                      className="absolute inset-0 origin-left bg-electric"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 0.02 : 1 }}
                      transition={{ duration: paused ? 0.3 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span className="block text-sm font-medium">{item.role}</span>
              </button>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
