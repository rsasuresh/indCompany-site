import clsx from "clsx";
import type { ReactNode } from "react";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  eyebrow,
  children,
  align = "left",
  tone = "light",
}: {
  title: ReactNode;
  eyebrow?: string;
  children?: ReactNode;
  align?: "left" | "center";
  /** "dark" for headings on the ink sections */
  tone?: "light" | "dark";
}) {
  return (
    <div className={clsx("max-w-4xl", align === "center" && "mx-auto text-center")}>
      <Reveal>
        {eyebrow && (
          <Eyebrow tone={tone} className={clsx("mb-6", align === "center" && "mx-auto")}>
            {eyebrow}
          </Eyebrow>
        )}
        <h2 className={clsx("display text-[2.75rem] sm:text-6xl lg:text-[4.5rem]", tone === "light" ? "text-fg" : "text-page")}>
          {title}
        </h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <p
            className={clsx(
              "mt-6 max-w-xl text-lg leading-relaxed",
              tone === "light" ? "text-muted" : "text-page/65",
              align === "center" && "mx-auto",
            )}
          >
            {children}
          </p>
        </Reveal>
      )}
    </div>
  );
}
