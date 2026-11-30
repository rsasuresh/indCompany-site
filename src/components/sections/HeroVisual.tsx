"use client";

import { Check } from "lucide-react";
import { motion, useTransform, type MotionValue } from "motion/react";

/**
 * Hero artwork: a bright gradient canvas with a clean app window and four
 * floating cards that tell the story from idea to shipped product
 * (on phones only the app window is shown).
 * Each card drifts a little as the page scrolls. Everything is HTML and CSS,
 * so it stays sharp at any size; all text scales with the canvas width.
 *
 * To use a real product screenshot instead, replace the app window's contents
 * with <Image src="/hero.png" alt="..." fill className="object-cover object-top" />.
 */
export function HeroVisual({ progress }: { progress: MotionValue<number> }) {
  const drift = (from: number, to: number) => useTransform(progress, [0, 1], [from, to]);
  const yWindow = drift(24, 0);
  const yIdea = drift(40, -12);
  const yShipped = drift(64, -20);
  const yStats = drift(20, -28);
  const yDesign = drift(52, -4);

  const card =
    "absolute rounded-[1.4em] border border-white/70 bg-white/80 p-[1.3em] text-left shadow-[0_2.2em_4em_-1.6em_rgb(20_30_90/0.45)] backdrop-blur-xl";

  return (
    <div
      aria-hidden="true"
      className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] [container-type:inline-size] sm:aspect-[16/9] sm:rounded-[2.5rem]"
      style={{
        background:
          "radial-gradient(55% 75% at 12% 18%, #8a63ff 0%, transparent 62%), radial-gradient(55% 80% at 88% 12%, #2f5bff 0%, transparent 62%), radial-gradient(65% 70% at 72% 105%, #5fd4ff 0%, transparent 60%), radial-gradient(50% 60% at 15% 105%, #ff9bd8 0%, transparent 60%), #dfe6ff",
      }}
    >
      <div className="absolute inset-0 text-left text-fg" style={{ fontSize: "clamp(7px, 1.32cqw, 16px)" }}>
        {/* App window */}
        <motion.div
          style={{ y: yWindow }}
          className="absolute left-1/2 top-[13%] w-[84%] -translate-x-1/2 overflow-hidden rounded-[1.6em] border border-white/80 bg-white shadow-[0_3em_6em_-2em_rgb(20_30_90/0.5)] sm:w-[54%]"
        >
          <div className="flex items-center gap-[0.9em] border-b border-line px-[1.4em] py-[1em]">
            <span className="grid size-[2em] place-items-center rounded-[0.6em] bg-linear-to-br from-electric to-violet text-[0.9em] font-semibold text-white">
              C
            </span>
            <span className="font-semibold">Clinic</span>
            <span className="ml-auto rounded-full bg-surface px-[1em] py-[0.4em] text-muted">Today</span>
            <span className="rounded-full bg-fg px-[1em] py-[0.4em] font-medium text-white">New booking</span>
          </div>
          <div className="p-[1.5em]">
            <p className="text-[1.7em] font-semibold tracking-tight">Appointments</p>
            <p className="mt-[0.2em] text-muted">8 visits booked for today</p>
            <ul className="mt-[1.2em] space-y-[0.7em]">
              {[
                ["09:30", "General check-up", "Confirmed", "bg-emerald-100 text-emerald-700", "from-sky-300 to-electric"],
                ["11:00", "Video consultation", "In 20 min", "bg-electric/10 text-electric", "from-violet to-fuchsia-400"],
                ["14:15", "Follow-up visit", "Confirmed", "bg-emerald-100 text-emerald-700", "from-amber-300 to-rose-400"],
                ["16:40", "Lab results review", "Waiting", "bg-surface text-muted", "from-teal-300 to-sky-500"],
              ].map(([time, title, status, pill, avatar]) => (
                <li key={time} className="flex items-center gap-[1em] rounded-[1em] border border-line px-[1em] py-[0.8em]">
                  <span className={`size-[2.4em] shrink-0 rounded-full bg-linear-to-br ${avatar}`} />
                  <span className="flex-1">
                    <span className="block font-medium">{title}</span>
                    <span className="block text-muted">{time}</span>
                  </span>
                  <span className={`rounded-full px-[0.9em] py-[0.35em] font-medium ${pill}`}>{status}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* The idea */}
        <motion.div style={{ y: yIdea }} className={`${card} left-[3.5%] top-[20%] w-[21%] max-sm:hidden`}>
          <p className="text-muted">The idea</p>
          <p className="mt-[0.5em] text-[1.25em] font-medium leading-snug tracking-tight">
            “Patients should book a visit in under a minute.”
          </p>
          <p className="mt-[0.9em] flex items-center gap-[0.6em] text-muted">
            <span className="size-[1.7em] rounded-full bg-linear-to-br from-amber-300 to-rose-400" />
            Founder, day one
          </p>
        </motion.div>

        {/* The design system */}
        <motion.div style={{ y: yDesign }} className={`${card} bottom-[9%] left-[6%] w-[18%] max-sm:hidden`}>
          <p className="text-muted">Design system</p>
          <p className="mt-[0.3em] text-[2.6em] font-semibold leading-none tracking-tighter">Aa</p>
          <p className="mt-[0.9em] flex gap-[0.5em]">
            {["bg-fg", "bg-electric", "bg-violet", "bg-sky-300", "bg-surface border border-line"].map((c) => (
              <span key={c} className={`size-[1.7em] rounded-full ${c}`} />
            ))}
          </p>
        </motion.div>

        {/* Shipped */}
        <motion.div style={{ y: yShipped }} className={`${card} right-[3.5%] top-[11%] w-[21%] max-sm:hidden`}>
          <p className="flex items-center gap-[0.7em] font-medium">
            <span className="grid size-[1.8em] place-items-center rounded-full bg-emerald-500 text-white">
              <Check className="size-[1.1em]" strokeWidth={3} />
            </span>
            Shipped to production
          </p>
          <p className="mt-[0.6em] text-muted">Version 2.4, all checks passed</p>
          <span className="mt-[0.9em] block h-[0.45em] overflow-hidden rounded-full bg-surface">
            <span className="block h-full w-full rounded-full bg-linear-to-r from-electric to-violet" />
          </span>
        </motion.div>

        {/* The result */}
        <motion.div style={{ y: yStats }} className={`${card} bottom-[8%] right-[5%] w-[22%] max-sm:hidden`}>
          <p className="text-muted">Bookings this week</p>
          <p className="mt-[0.2em] flex items-end gap-[0.6em]">
            <span className="text-[2.4em] font-semibold leading-none tracking-tighter">1,284</span>
            <span className="rounded-full bg-emerald-100 px-[0.7em] py-[0.25em] font-medium text-emerald-700">+38%</span>
          </p>
          <svg viewBox="0 0 200 54" className="mt-[0.9em] w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="hv-area" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#2f5bff" stopOpacity="0.28" />
                <stop offset="1" stopColor="#2f5bff" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="0">
                <stop stopColor="#2f5bff" />
                <stop offset="1" stopColor="#7c4dff" />
              </linearGradient>
            </defs>
            <path d="M0 44 C25 40 35 28 60 30 S95 42 120 22 S165 14 200 4 V54 H0Z" fill="url(#hv-area)" />
            <path d="M0 44 C25 40 35 28 60 30 S95 42 120 22 S165 14 200 4" fill="none" stroke="url(#hv-line)" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
}
