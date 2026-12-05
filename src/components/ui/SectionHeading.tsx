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
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Reveal>
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h2 className="display text-[2.4rem] text-fg sm:text-5xl lg:text-[3.5rem]">{title}</h2>
      </Reveal>
      {children && (
        <Reveal delay={0.1}>
          <p className={clsx("mt-6 max-w-xl text-lg leading-relaxed text-muted", align === "center" && "mx-auto")}>
            {children}
          </p>
        </Reveal>
      )}
    </div>
  );
}
