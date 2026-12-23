import clsx from "clsx";
import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  eyebrow,
  children,
  align = "left",
}: {
  title: ReactNode;
  eyebrow?: string;
  children?: ReactNode;
  align?: "left" | "center";
  /** Kept for older markup; headings look the same everywhere. */
  tone?: "light" | "dark";
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Reveal>
        {eyebrow && <Eyebrow className={clsx("mb-7", align === "center" && "mx-auto")}>{eyebrow}</Eyebrow>}
        <h2 className="display text-4xl text-fg sm:text-5xl lg:text-[3.5rem]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.08}>
          <p className={clsx("mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg", align === "center" && "mx-auto")}>{children}</p>
        </Reveal>
      )}
    </div>
  );
}
