"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projectCategories, projects } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Case-study cards in two columns: a large rounded cover, then the name,
 * category, description and technologies underneath.
 * `filter` adds the category filter (used on the Portfolio page).
 */
export function PortfolioGrid({ limit, filter = true }: { limit?: number; filter?: boolean }) {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const filtered = projects.filter((p) => active === "All" || p.category === active);
  const shown = limit && active === "All" ? filtered.slice(0, limit) : filtered;
  const count = (c: (typeof projectCategories)[number]) =>
    c === "All" ? projects.length : projects.filter((p) => p.category === c).length;

  return (
    <div>
      {filter && (
        <>
          <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-5 mb-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={clsx(
                  "relative flex h-11 shrink-0 items-center gap-2 rounded-full px-5 transition-colors duration-300",
                  active === c ? "text-white" : "bg-surface text-fg hover:bg-raised",
                )}
              >
                {active === c && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ duration: 0.45, ease }} />
                )}
                <span className="relative font-medium">{c}</span>
                <span className={clsx("relative text-sm tabular-nums", active === c ? "text-white/60" : "text-muted")}>{count(c)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
        </>
      )}

      <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <article className="group">
                <ProjectArt project={p} className="aspect-[4/3] rounded-[2rem] sm:rounded-[2.5rem]" />
                <div className="mt-6 flex items-start justify-between gap-6 px-1">
                  <h3 className="display text-3xl text-fg sm:text-4xl">{p.title}</h3>
                  <span className="mt-1.5 shrink-0 rounded-full bg-surface px-4 py-1.5 text-sm font-medium text-fg">{p.category}</span>
                </div>
                <p className="mt-3 max-w-lg px-1 text-lg leading-relaxed text-muted">{p.description}</p>
                <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2 px-1">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-fg/80">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
