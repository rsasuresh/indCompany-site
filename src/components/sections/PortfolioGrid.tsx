"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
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
                  active === c ? "text-page" : "border-[1.5px] border-fg/20 text-fg/70 hover:border-fg hover:text-fg",
                )}
              >
                {active === c && (
                  <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ duration: 0.45, ease }} />
                )}
                <span className="relative font-medium">{c}</span>
                <span className={clsx("relative text-sm tabular-nums", active === c ? "text-page/60" : "text-fg/40")}>{count(c)}</span>
              </button>
            ))}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
          </p>
        </>
      )}

      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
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
              <article className="card-pop group h-full overflow-hidden rounded-[1.75rem]">
                <div className="relative border-b-[1.5px] border-fg">
                  <ProjectArt project={p} className="aspect-[4/3]" />
                  <span className="label-mono absolute left-4 top-4 rounded-full border-[1.5px] border-fg bg-lime px-3 py-1 text-fg">
                    {p.category}
                  </span>
                </div>
                <div className="p-6 sm:p-8">
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="display text-3xl text-fg sm:text-4xl">{p.title}</h3>
                    <span
                      aria-hidden="true"
                      className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border-[1.5px] border-fg transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:bg-electric group-hover:text-page group-hover:border-electric"
                    >
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted sm:text-lg">{p.description}</p>
                  <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full bg-raised px-3 py-1 font-mono text-xs text-fg/75">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
