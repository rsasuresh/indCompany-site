"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { testimonials } from "@/content/home";

/** One large quote at a time; the reader picks who to hear from. */
export function Testimonials() {
  const [index, setIndex] = useState(0);
  const t = testimonials[index];

  return (
    <section id="testimonials" className="relative overflow-hidden border-y border-line bg-navy/50 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute left-1/2 top-0 h-64 w-[720px] -translate-x-1/2 rounded-full bg-violet/15 blur-[120px]" />
      <Container className="relative">
        <h2 className="text-4xl font-semibold leading-[1.05] text-snow sm:text-5xl">What clients say</h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <div className="min-h-64" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="font-display text-2xl leading-snug text-snow sm:text-[2.1rem] sm:leading-[1.25]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-full bg-linear-to-br from-electric to-violet font-display text-lg font-semibold"
                  >
                    {t.name.charAt(0)}
                  </span>
                  <span>
                    <span className="block font-medium text-snow">{t.name}</span>
                    <span className="block text-sm text-mist">{t.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <ul className="flex flex-col gap-2 self-start">
            {testimonials.map((item, i) => (
              <li key={i}>
                <button
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                  className={clsx(
                    "w-full rounded-2xl border px-5 py-4 text-left transition duration-300",
                    i === index
                      ? "glass border-white/25"
                      : "border-transparent text-mist hover:border-line hover:bg-white/3",
                  )}
                >
                  <span className={clsx("block font-medium", i === index ? "text-snow" : "text-snow/70")}>
                    {item.role}
                  </span>
                  <span className="mt-0.5 block text-sm text-mist">{item.name}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
