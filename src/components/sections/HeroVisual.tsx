"use client";

import { Check, Sparkles } from "lucide-react";
import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * Hero artwork: what the company does, in one picture. A code-and-preview
 * window sits in the middle; four floating cards around it stand for design,
 * AI, cloud delivery and mobile apps. Nothing here depicts a specific client.
 * Each card drifts a little as the page scrolls. Everything is HTML and CSS,
 * so it stays sharp at any size; all text scales with the canvas width.
 * On phones only the central window is shown. `compact` shows only that window,
 * larger, for use in a narrow column beside the hero text.
 */
export function HeroVisual({ progress, compact = false }: { progress: MotionValue<number>; compact?: boolean }) {
  const drift = (from: number, to: number) => useTransform(progress, [0, 1], [from, to]);
  const yWindow = drift(24, 0);
  const yDesign = drift(40, -12);
  const yCloud = drift(64, -20);
  const yMobile = drift(20, -28);
  const yAi = drift(52, -4);

  const card = compact
    ? "hidden"
    : "absolute rounded-[1.4em] border border-line bg-raised/75 p-[1.3em] shadow-[0_2em_4em_-1.5em_rgb(0_0_0/0.7),inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl max-sm:hidden";
  const label = "text-[0.92em] font-medium text-muted";

  const code: [string, string][] = [
    ["text-violet", "export default function"],
    ["text-fg", " Product() {"],
    ["text-violet", "  return"],
    ["text-fg", " ("],
    ["text-cyan", "    <Layout>"],
    ["text-cyan", "      <Header />"],
    ["text-cyan", "      <Dashboard"],
    ["text-emerald-400", "        fast secure"],
    ["text-cyan", "      />"],
    ["text-cyan", "    </Layout>"],
    ["text-fg", "  );"],
    ["text-fg", "}"],
  ];
  // Group the tokens above into lines of code.
  const lines = [[0, 1], [2, 3], [4], [5], [6], [7], [8], [9], [10], [11]];

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line shadow-[0_40px_100px_-30px_rgb(0_0_0/0.8),inset_0_1px_0_rgb(255_255_255/0.08)] [container-type:inline-size] sm:rounded-[2rem] ${compact ? "" : "sm:aspect-[16/9]"}`}
      style={{
        background:
          "radial-gradient(55% 75% at 10% 15%, color-mix(in oklab, var(--color-violet) 28%, transparent) 0%, transparent 60%), radial-gradient(55% 80% at 90% 5%, color-mix(in oklab, var(--color-electric) 22%, transparent) 0%, transparent 60%), radial-gradient(65% 70% at 75% 110%, color-mix(in oklab, var(--color-cyan) 16%, transparent) 0%, transparent 60%), var(--color-surface)",
      }}
    >
      <div className="absolute inset-0 text-left text-fg" style={{ fontSize: compact ? "clamp(7px, 2.05cqw, 15px)" : "clamp(7px, 1.32cqw, 16px)" }}>
        {/* Code on the left, the running product on the right */}
        <motion.div
          style={{ y: yWindow }}
          className={`absolute left-1/2 w-[88%] -translate-x-1/2 overflow-hidden rounded-[1.6em] border border-line bg-stage shadow-[0_2.4em_5em_-2em_rgb(0_0_0/0.7)] ${compact ? "top-[9%] sm:w-[90%]" : "top-[13%] sm:w-[56%]"}`}
        >
          <div className="flex items-center gap-[0.6em] border-b border-line px-[1.3em] py-[0.9em]">
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="ml-[1em] rounded-t-[0.5em] border-b-2 border-electric px-[0.9em] py-[0.2em] font-medium">product.tsx</span>
            <span className="px-[0.9em] text-muted">api.ts</span>
            <span className="ml-auto flex items-center gap-[0.5em] rounded-full bg-emerald-400/15 px-[0.9em] py-[0.3em] font-medium text-emerald-300">
              <span className="size-[0.6em] rounded-full bg-emerald-400 shadow-[0_0_8px_var(--color-emerald-400)]" />
              Live preview
            </span>
          </div>

          <div className="grid grid-cols-[1fr_1.05fr]">
            <pre className="border-r border-line bg-surface/60 p-[1.4em] font-mono text-[0.95em] leading-[1.75]">
              {lines.map((tokens, i) => (
                <span key={i} className="block">
                  <span className="mr-[1.2em] inline-block w-[1.2em] text-right text-fg/25">{i + 1}</span>
                  {tokens.map((t) => (
                    <span key={t} className={code[t][0]}>
                      {code[t][1]}
                    </span>
                  ))}
                </span>
              ))}
            </pre>

            {/* Abstract preview of the page that code produces */}
            <div className="space-y-[0.9em] p-[1.4em]">
              <div className="flex items-center gap-[0.7em]">
                <span className="size-[1.8em] rounded-[0.5em] bg-linear-to-br from-electric to-violet" />
                <span className="h-[0.7em] w-[28%] rounded-full bg-fg/80" />
                <span className="ml-auto h-[1.8em] w-[22%] rounded-full bg-linear-to-r from-violet to-electric" />
              </div>
              <div className="grid grid-cols-3 gap-[0.7em]">
                {["from-electric/20 to-electric/5", "from-violet/20 to-violet/5", "from-cyan/20 to-cyan/5"].map((g) => (
                  <div key={g} className={`rounded-[0.9em] bg-linear-to-br p-[0.9em] ${g}`}>
                    <span className="block h-[0.5em] w-[60%] rounded-full bg-fg/25" />
                    <span className="mt-[0.7em] block h-[1.1em] w-[45%] rounded-full bg-fg/75" />
                  </div>
                ))}
              </div>
              <div className="rounded-[0.9em] border border-line p-[0.9em]">
                <svg viewBox="0 0 300 90" className="w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#8b7bff" stopOpacity="0.35" />
                      <stop offset="1" stopColor="#8b7bff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#8b7bff" />
                      <stop offset="1" stopColor="#5fd4ff" />
                    </linearGradient>
                  </defs>
                  <path d="M0 74 C40 68 55 46 95 50 S150 72 190 36 S255 22 300 8 V90 H0Z" fill="url(#hv-area)" />
                  <path d="M0 74 C40 68 55 46 95 50 S150 72 190 36 S255 22 300 8" fill="none" stroke="url(#hv-line)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              {[70, 52].map((w) => (
                <div key={w} className="flex items-center gap-[0.8em]">
                  <span className="size-[1.6em] shrink-0 rounded-full bg-fg/10" />
                  <span className="h-[0.6em] rounded-full bg-fg/15" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* UI/UX design */}
        <motion.div style={{ y: yDesign }} className={`${card} left-[3.5%] top-[19%] w-[19%]`}>
          <p className={label}>UI/UX Design</p>
          <p className="mt-[0.25em] text-[2.8em] font-semibold leading-none tracking-tighter">Aa</p>
          <p className="mt-[0.9em] flex gap-[0.5em]">
            {["bg-fg", "bg-electric", "bg-violet", "bg-cyan", "bg-stage border border-line"].map((c) => (
              <span key={c} className={`size-[1.7em] rounded-full ${c}`} />
            ))}
          </p>
          <p className="mt-[0.9em] flex gap-[0.5em]">
            <span className="h-[2em] flex-1 rounded-full bg-fg" />
            <span className="h-[2em] flex-1 rounded-full border border-line" />
          </p>
        </motion.div>

        {/* AI */}
        <motion.div style={{ y: yAi }} className={`${card} bottom-[9%] left-[5.5%] w-[21%]`}>
          <p className={label}>AI &amp; Machine Learning</p>
          <p className="mt-[0.8em] flex items-center gap-[0.6em] rounded-[0.9em] bg-stage/70 px-[0.9em] py-[0.7em]">
            <Sparkles className="size-[1.2em] shrink-0 text-violet" />
            Summarise this week
          </p>
          <div className="mt-[0.8em] space-y-[0.5em]">
            <span className="block h-[0.55em] w-full rounded-full bg-linear-to-r from-electric/50 to-violet/50" />
            <span className="block h-[0.55em] w-[86%] rounded-full bg-fg/12" />
            <span className="block h-[0.55em] w-[60%] rounded-full bg-fg/12" />
          </div>
        </motion.div>

        {/* Cloud delivery */}
        <motion.div style={{ y: yCloud }} className={`${card} right-[3.5%] top-[11%] w-[20%]`}>
          <p className={label}>Cloud &amp; Delivery</p>
          <p className="mt-[0.7em] flex items-center gap-[0.7em] font-medium">
            <span className="grid size-[1.8em] shrink-0 place-items-center rounded-full bg-emerald-400 text-stage">
              <Check className="size-[1.1em]" strokeWidth={3} />
            </span>
            Deployed
          </p>
          <ul className="mt-[0.8em] space-y-[0.45em] text-muted">
            {["Tests passed", "Security checked", "Live worldwide"].map((step) => (
              <li key={step} className="flex items-center gap-[0.6em]">
                <span className="size-[0.55em] rounded-full bg-emerald-400" />
                {step}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Mobile */}
        <motion.div style={{ y: yMobile }} className={`${card} bottom-[7%] right-[5%] w-[17%]`}>
          <p className={label}>Mobile Apps</p>
          <div className="mx-auto mt-[0.8em] w-[72%] rounded-[1.5em] border-[0.25em] border-fg/25 bg-stage p-[0.6em]">
            <span className="mx-auto block h-[0.4em] w-[35%] rounded-full bg-fg/80" />
            <span className="mt-[0.7em] block h-[3.6em] rounded-[0.8em] bg-linear-to-br from-electric to-violet" />
            <span className="mt-[0.6em] block h-[0.5em] w-[80%] rounded-full bg-fg/20" />
            <span className="mt-[0.4em] block h-[0.5em] w-[55%] rounded-full bg-fg/20" />
            <span className="mt-[0.7em] block h-[1.6em] rounded-full bg-fg/90" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
