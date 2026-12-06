import clsx from "clsx";
import type { ReactNode } from "react";

/** Small pill label with a dot, sitting above a section title. `tone="dark"` is for the dark panels. */
export function Eyebrow({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "dark" }) {
  return (
    <p
      className={clsx(
        "inline-flex w-fit items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium",
        tone === "light" ? "border-line bg-white text-fg" : "border-white/20 bg-white/10 text-white",
        className,
      )}
    >
      <span className={clsx("size-1.5 rounded-full", tone === "light" ? "bg-fg" : "bg-white")} />
      {children}
    </p>
  );
}
