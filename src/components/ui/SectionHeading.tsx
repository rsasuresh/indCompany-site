import clsx from "clsx";
import type { ReactNode } from "react";

export function SectionHeading({
  title,
  children,
  align = "left",
  tone = "dark",
  as: Tag = "h2",
}: {
  title: string;
  children?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
}) {
  return (
    <div className={clsx("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Tag
        className={clsx(
          "text-4xl font-semibold leading-[1.05] sm:text-5xl",
          tone === "dark" ? "text-snow" : "text-ink",
        )}
      >
        {title}
      </Tag>
      {children && (
        <p className={clsx("mt-5 text-lg leading-relaxed", tone === "dark" ? "text-mist" : "text-slate-600")}>
          {children}
        </p>
      )}
    </div>
  );
}
