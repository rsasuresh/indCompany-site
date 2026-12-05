import clsx from "clsx";
import type { ReactNode } from "react";

/** Small uppercase label in the brand blue, sitting above a section title. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={clsx("text-sm font-semibold uppercase tracking-[0.12em] text-electric", className)}>{children}</p>
  );
}
