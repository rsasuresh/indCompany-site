"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { projectCategories, projects } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

const ease = [0.16, 1, 0.3, 1] as const;
const tints = ["bg-tint-blue", "bg-tint-violet", "bg-tint-mint", "bg-tint-peach"];

/**
 * Case-study cards in two columns: the cover framed on light grey, then the name,
 * description and technologies underneath with plenty of air.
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
          <div role="group" aria-label="Filter projects by category" className="no-scrollbar -mx-6 mb-14 flex gap-2 overflow-x-auto px-6 sm:mx-0 sm:px-0">
            {projectCategories.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={active === c}
                onClick={() => setActive(c)}
                className={clsx(
                  "relative flex h-11 shrink-0 items-center gap-2 rounded-full px-5 transition-colors duration-300",
                  active === c ? "text-white" : "bg-soft text-fg/70 hover:bg-raised hover:text-fg",
                )}
              >
                {active === c && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ duration: 0.45, ease }} />
                )}
                <span className="relative font-medium">{c}</span>
                <span className={clsx("relative text-sm tabular-nums", active === c ? "text-white/60" : "text-fg/40")}>{count(c)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
        </>
      )}

      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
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
                <div className={`relative overflow-hidden rounded-[2rem] p-4 transition-transform duration-500 ease-out-soft group-hover:-translate-y-1 sm:p-6 ${tints[projects.indexOf(p) % tints.length]}`}>
                  <div className="overflow-hidden rounded-2xl border border-white bg-white shadow-lift">
                    <ProjectArt project={p} className="aspect-[4/3]" />
                  </div>
                  <span className="absolute left-7 top-7 rounded-full bg-white px-3 py-1 text-sm font-medium text-fg shadow-soft sm:left-9 sm:top-9">
                    {p.category}
                  </span>
                </div>
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="display text-3xl text-fg">{p.title}</h3>
                    <p className="mt-2 max-w-lg leading-relaxed text-muted">{p.description}</p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 grid size-11 shrink-0 place-items-center rounded-full bg-fg text-white transition duration-500 ease-out-soft group-hover:rotate-45"
                  >
                    <ArrowUpRight size={16} weight="bold" />
                  </span>
                </div>
                <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full bg-soft px-3 py-1 text-sm text-fg/70">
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
