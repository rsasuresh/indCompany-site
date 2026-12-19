import clsx from "clsx";
import type { ReactNode } from "react";

/**
 * Small label above a section title: an orange square and mono capitals.
 * `tone="dark"` is for the ink sections.
 */
export function Eyebrow({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p className={clsx("label-mono inline-flex w-fit items-center gap-2.5", tone === "light" ? "text-fg" : "text-page", className)}>
      <span aria-hidden="true" className="size-2 bg-electric" />
      {children}
    </p>
  );
}
