"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projectCategories, projects } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

export function PortfolioGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const filtered = projects.filter((p) => active === "All" || p.category === active);
  const shown = limit && active === "All" ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {projectCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={clsx(
              "relative h-10 rounded-full px-4 text-sm transition-colors",
              active === c ? "text-ink" : "glass text-mist hover:text-snow",
            )}
          >
            {active === c && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-white"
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

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden rounded-[1.75rem] border border-line bg-navy transition-colors duration-500 hover:border-white/25"
            >
              <ProjectArt project={p} />
              <div className="p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-2xl font-semibold text-snow">{p.title}</h3>
                  <span className="shrink-0 rounded-full border border-line px-3 py-1 text-xs text-mist">
                    {p.category}
                  </span>
                </div>
                <p className="mt-3 leading-relaxed text-mist">{p.description}</p>
                <ul aria-label="Technologies used" className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-md bg-white/6 px-2.5 py-1 text-xs text-snow/85">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
