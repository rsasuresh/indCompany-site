import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Small technical label above a section title: a glowing dot and mono capitals.
 * `tone` is kept for compatibility; both tones look the same on the dark theme.
 */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={clsx("label-mono inline-flex w-fit items-center gap-2.5 text-muted", className)}>
      <span className="relative flex size-1.5">
        <span className="absolute inset-0 rounded-full bg-electric blur-[3px]" />
        <span className="relative size-1.5 rounded-full bg-electric" />
      </span>
      {children}
    </p>
  );
}
