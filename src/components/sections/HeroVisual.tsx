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
    : "absolute rounded-[1.4em] border border-white/80 bg-white/90 p-[1.3em] shadow-[0_1.6em_3.5em_-1.8em_rgb(16_18_30/0.28)] backdrop-blur-xl max-sm:hidden";
  const label = "text-[0.92em] font-medium text-muted";

  const code: [string, string][] = [
    ["text-violet", "export default function"],
    ["text-fg", " Product() {"],
    ["text-violet", "  return"],
    ["text-fg", " ("],
    ["text-electric", "    <Layout>"],
    ["text-electric", "      <Header />"],
    ["text-electric", "      <Dashboard"],
    ["text-emerald-600", "        fast secure"],
    ["text-electric", "      />"],
    ["text-electric", "    </Layout>"],
    ["text-fg", "  );"],
    ["text-fg", "}"],
  ];
  // Group the tokens above into lines of code.
  const lines = [[0, 1], [2, 3], [4], [5], [6], [7], [8], [9], [10], [11]];

  return (
    <div
      aria-hidden="true"
      className={`relative aspect-[4/3] overflow-hidden rounded-[1.5rem] border border-line shadow-[0_30px_80px_-40px_rgb(15_23_42/0.35)] [container-type:inline-size] sm:rounded-[2rem] ${compact ? "" : "sm:aspect-[16/9]"}`}
      style={{
        background:
          "radial-gradient(55% 75% at 10% 15%, #d6e4ff 0%, transparent 60%), radial-gradient(55% 80% at 90% 5%, #dbeafe 0%, transparent 60%), radial-gradient(65% 70% at 75% 110%, #d5f0fb 0%, transparent 60%), radial-gradient(50% 60% at 12% 110%, #e6ecfb 0%, transparent 60%), #f1f5fb",
      }}
    >
      <div className="absolute inset-0 text-left text-fg" style={{ fontSize: compact ? "clamp(7px, 2.05cqw, 15px)" : "clamp(7px, 1.32cqw, 16px)" }}>
        {/* Code on the left, the running product on the right */}
        <motion.div
          style={{ y: yWindow }}
          className={`absolute left-1/2 w-[88%] -translate-x-1/2 overflow-hidden rounded-[1.6em] border border-white/80 bg-white shadow-[0_2.4em_5em_-2em_rgb(16_18_30/0.3)] ${compact ? "top-[9%] sm:w-[90%]" : "top-[13%] sm:w-[56%]"}`}
        >
          <div className="flex items-center gap-[0.6em] border-b border-line px-[1.3em] py-[0.9em]">
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="size-[0.8em] rounded-full bg-fg/15" />
            <span className="ml-[1em] rounded-t-[0.5em] border-b-2 border-electric px-[0.9em] py-[0.2em] font-medium">product.tsx</span>
            <span className="px-[0.9em] text-muted">api.ts</span>
            <span className="ml-auto flex items-center gap-[0.5em] rounded-full bg-emerald-100 px-[0.9em] py-[0.3em] font-medium text-emerald-700">
              <span className="size-[0.6em] rounded-full bg-emerald-500" />
              Live preview
            </span>
          </div>

          <div className="grid grid-cols-[1fr_1.05fr]">
            <pre className="border-r border-line bg-surface/70 p-[1.4em] font-mono text-[0.95em] leading-[1.75]">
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
                <span className="ml-auto h-[1.8em] w-[22%] rounded-full bg-fg" />
              </div>
              <div className="grid grid-cols-3 gap-[0.7em]">
                {["from-electric/15 to-electric/5", "from-violet/15 to-violet/5", "from-sky-300/30 to-sky-300/10"].map((g) => (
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
                      <stop stopColor="#2f5bff" stopOpacity="0.25" />
                      <stop offset="1" stopColor="#2f5bff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#2f5bff" />
                      <stop offset="1" stopColor="#7c4dff" />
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
            {["bg-fg", "bg-electric", "bg-violet", "bg-sky-300", "bg-surface border border-line"].map((c) => (
              <span key={c} className={`size-[1.7em] rounded-full ${c}`} />
            ))}
          </p>
          <p className="mt-[0.9em] flex gap-[0.5em]">
            <span className="h-[2em] flex-1 rounded-full bg-fg" />
            <span className="h-[2em] flex-1 rounded-full border border-line bg-white" />
          </p>
        </motion.div>

        {/* AI */}
        <motion.div style={{ y: yAi }} className={`${card} bottom-[9%] left-[5.5%] w-[21%]`}>
          <p className={label}>AI &amp; Machine Learning</p>
          <p className="mt-[0.8em] flex items-center gap-[0.6em] rounded-[0.9em] bg-surface px-[0.9em] py-[0.7em]">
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
            <span className="grid size-[1.8em] shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="size-[1.1em]" strokeWidth={3} />
            </span>
            Deployed
          </p>
          <ul className="mt-[0.8em] space-y-[0.45em] text-muted">
            {["Tests passed", "Security checked", "Live worldwide"].map((step) => (
              <li key={step} className="flex items-center gap-[0.6em]">
                <span className="size-[0.55em] rounded-full bg-emerald-500" />
                {step}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Mobile */}
        <motion.div style={{ y: yMobile }} className={`${card} bottom-[7%] right-[5%] w-[17%]`}>
          <p className={label}>Mobile Apps</p>
          <div className="mx-auto mt-[0.8em] w-[72%] rounded-[1.5em] border-[0.25em] border-fg bg-white p-[0.6em]">
            <span className="mx-auto block h-[0.4em] w-[35%] rounded-full bg-fg/80" />
            <span className="mt-[0.7em] block h-[3.6em] rounded-[0.8em] bg-linear-to-br from-electric to-violet" />
            <span className="mt-[0.6em] block h-[0.5em] w-[80%] rounded-full bg-fg/20" />
            <span className="mt-[0.4em] block h-[0.5em] w-[55%] rounded-full bg-fg/20" />
            <span className="mt-[0.7em] block h-[1.6em] rounded-full bg-fg" />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
