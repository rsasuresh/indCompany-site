"use client";

import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projectCategories, projects, type Project } from "@/content/projects";
import { ProjectArt } from "./ProjectArt";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Projects as a showcase: every third project is a full-width feature
 * (text beside a large cover); the ones between sit side by side.
 * The filter shows how many projects each category holds.
 */
export function PortfolioGrid({ limit }: { limit?: number }) {
  const [active, setActive] = useState<(typeof projectCategories)[number]>("All");
  const filtered = projects.filter((p) => active === "All" || p.category === active);
  const shown = limit && active === "All" ? filtered.slice(0, limit) : filtered;
  const count = (c: (typeof projectCategories)[number]) =>
    c === "All" ? projects.length : projects.filter((p) => p.category === c).length;

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:inline-flex sm:rounded-full sm:border sm:border-line sm:bg-white sm:p-1"
      >
        {projectCategories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={clsx(
              "relative flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-sm transition-colors duration-300",
              active === c ? "text-white" : "text-muted hover:text-fg max-sm:border max-sm:border-line",
            )}
          >
            {active === c && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ duration: 0.45, ease }} />
            )}
            <span className="relative font-medium">{c}</span>
            <span className={clsx("relative text-xs tabular-nums", active === c ? "text-white/60" : "text-muted/70")}>{count(c)}</span>
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => {
            // Feature every third project, and any project that would otherwise sit alone in a row.
            const feature = i % 3 === 0 || (i % 3 === 1 && i === shown.length - 1);
            return (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease }}
                className={clsx(feature && "lg:col-span-2")}
              >
                <ProjectCard project={p} feature={feature} flip={feature && i % 2 === 1} />
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function ProjectCard({ project: p, feature, flip }: { project: Project; feature: boolean; flip: boolean }) {
  return (
    <article
      className={clsx(
        "card group h-full overflow-hidden rounded-[2rem] p-2.5 transition duration-500 ease-out-soft hover:border-fg/15 hover:shadow-[0_30px_60px_-40px_rgb(16_18_30/0.35)]",
        feature && "lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-stretch",
      )}
    >
      <ProjectArt
        project={p}
        className={clsx("aspect-[16/11] rounded-[1.5rem]", feature && "lg:aspect-auto lg:min-h-[28rem]", feature && !flip && "lg:order-2")}
      />
      <div className={clsx("flex flex-col p-6 sm:p-8", feature && "lg:justify-center lg:p-12")}>
        <p className="text-sm font-medium text-electric">{p.category}</p>
        <h3 className={clsx("display mt-3 text-fg", feature ? "text-3xl sm:text-5xl" : "text-3xl")}>{p.title}</h3>
        <p className={clsx("mt-3 leading-relaxed text-muted", feature ? "max-w-md text-lg" : "")}>{p.description}</p>
        <ul aria-label="Technologies used" className={clsx("flex flex-wrap gap-2", feature ? "mt-8" : "mt-6")}>
          {p.tech.map((t) => (
            <li key={t} className="rounded-full bg-surface px-3 py-1 text-[0.8rem] text-fg/75">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
