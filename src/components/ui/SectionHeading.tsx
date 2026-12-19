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
}) {
  return (
    <div className={clsx("max-w-4xl", align === "center" && "mx-auto text-center")}>
      <Reveal>
        {eyebrow && <Eyebrow className={clsx("mb-6", align === "center" && "mx-auto")}>{eyebrow}</Eyebrow>}
        <h2 className="display text-gradient pb-1 text-[2.6rem] sm:text-6xl lg:text-[4.25rem]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <p className={clsx("mt-6 max-w-xl text-lg leading-relaxed text-muted", align === "center" && "mx-auto")}>{children}</p>
        </Reveal>
      )}
    </div>
  );
}
