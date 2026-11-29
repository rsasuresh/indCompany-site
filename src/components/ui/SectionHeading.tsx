import clsx from "clsx";
import type { ReactNode } from "react";
import { Reveal, RiseText } from "./Reveal";

export function SectionHeading({
  title,
  children,
  align = "left",
}: {
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div className={clsx("max-w-4xl", align === "center" && "mx-auto text-center")}>
      <RiseText text={title} className="display text-5xl text-snow sm:text-7xl lg:text-[5.5rem]" />
      {children && (
        <Reveal delay={0.15}>
          <p className={clsx("mt-7 max-w-xl text-lg leading-relaxed text-mist sm:text-xl", align === "center" && "mx-auto")}>
            {children}
          </p>
        </Reveal>
      )}
    </div>
  );
}
