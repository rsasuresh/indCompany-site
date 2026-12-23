import clsx from "clsx";
import type { ReactNode } from "react";

/** Small label above a section title: a pill with a gradient dot. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={clsx("inline-flex w-fit items-center gap-2 rounded-full bg-soft px-3.5 py-1.5 text-sm font-medium text-fg/75", className)}>
      <span aria-hidden="true" className="size-2 rounded-full bg-gradient-to-br from-electric via-violet to-pink" />
      {children}
    </p>
  );
}
