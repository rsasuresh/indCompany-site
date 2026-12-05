import clsx from "clsx";
import type { ReactNode } from "react";

/** Small label that sits above a section title. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={clsx("inline-flex items-center gap-2 text-sm font-medium text-muted", className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-electric" />
      {children}
    </p>
  );
}
