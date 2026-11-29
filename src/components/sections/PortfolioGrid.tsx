"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Tilt } from "@/components/ui/Tilt";
import { projectCategories, projects } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const filtered = projects.filter((p) => active === "All" || p.category === active);
  const shown = limit && active === "All" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2.5">
        {projectCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={clsx(
              "relative h-12 rounded-full px-6 transition-colors duration-300",
              active === c ? "text-page" : "glass text-muted hover:text-fg",
            )}
          >
            {active === c && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-fg"
                transition={{ type: "spring", stiffness: 400, damping: 34 }}
              />
            )}
            <span className="relative font-medium">{c}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      {/* Two columns, the second one set lower, so the cards read as a staggered wall */}
      <ul className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={clsx(i % 2 === 1 && "md:translate-y-28")}
            >
              <Tilt>
                <article className="group">
                  <div className="overflow-hidden rounded-[2.25rem] shadow-[0_40px_80px_-40px_rgb(47_91_255/0.55)] transition-shadow duration-500 group-hover:shadow-[0_50px_90px_-35px_rgb(124_77_255/0.7)]">
                    <ProjectArt project={p} />
                  </div>
                  <div className="mt-7 flex items-start justify-between gap-6">
                    <h3 className="display text-4xl text-fg">{p.title}</h3>
                    <span className="mt-2 shrink-0 rounded-full border border-line px-4 py-1.5 text-sm text-muted">{p.category}</span>
                  </div>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">{p.description}</p>
                  <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-fg/5 px-3.5 py-1.5 text-sm text-fg/80">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Tilt>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {/* room for the lowered second column */}
      <div aria-hidden="true" className="hidden md:block md:h-28" />
    </div>
  );
}
