"use client";

import clsx from "clsx";
import type { ComponentProps } from "react";

/**
 * A panel that glows where the pointer is (styling in the `spotlight` utility in globals.css).
 * Renders a <div>; pass `className` for size, padding and radius.
 */
export function Spotlight({ className, children, ...rest }: ComponentProps<"div">) {
  return (
    <div
      {...rest}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={clsx("card spotlight", className)}
    >
      {children}
    </div>
  );
}
