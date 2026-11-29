"use client";

import { motion } from "motion/react";

const ease = [0.76, 0, 0.24, 1] as const;

/** Re-mounts on every navigation: a gradient curtain lifts to reveal the new page. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, ease }}
        className="pointer-events-none fixed inset-0 z-[80] origin-top bg-linear-to-b from-electric to-violet"
      />
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.9, delay: 0.08, ease }}
        className="pointer-events-none fixed inset-0 z-[79] origin-top bg-white"
      />
      {children}
    </>
  );
}
