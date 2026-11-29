"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/** One easing curve and one tempo for the whole site keeps the motion calm and consistent. */
export const ease = [0.16, 1, 0.3, 1] as const;

/** Content fades in and settles upward by a few pixels, once, as it enters the viewport. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** A heading that eases into focus: a soft fade with a slight blur clearing. */
export function RiseText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  /** Animate on mount instead of on scroll (for content at the top of a page). */
  immediate?: boolean;
}) {
  const MotionTag = motion[Tag];
  const shown = { opacity: 1, y: 0, filter: "blur(0px)" };
  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y: 14, filter: "blur(10px)" }}
      {...(immediate ? { animate: shown } : { whileInView: shown, viewport: { once: true, margin: "-8% 0px" } })}
      transition={{ duration: 1.1, delay, ease }}
    >
      {text}
    </MotionTag>
  );
}
