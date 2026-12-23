"use client";

import { useCallback, useRef } from "react";

/**
 * Drives the `spotlight` utility in globals.css. Spread the returned handlers onto an
 * element that has the `spotlight` class: the light follows the pointer, and with `tilt`
 * the card leans a few degrees toward it. Values are written straight to CSS variables,
 * so moving the pointer never re-renders React.
 *
 * Tilt is skipped on touch screens and for visitors who prefer reduced motion.
 */
export function usePointerGlow<T extends HTMLElement>({ tilt = 0 }: { tilt?: number } = {}) {
  const frame = useRef(0);

  const onPointerMove = useCallback(
    (e: React.PointerEvent<T>) => {
      const el = e.currentTarget;
      const x = e.clientX;
      const y = e.clientY;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (x - r.left) / r.width;
        const py = (y - r.top) / r.height;
        el.style.setProperty("--mx", `${px * 100}%`);
        el.style.setProperty("--my", `${py * 100}%`);
        if (tilt && e.pointerType === "mouse" && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          el.style.setProperty("--rx", `${(0.5 - py) * tilt}deg`);
          el.style.setProperty("--ry", `${(px - 0.5) * tilt}deg`);
        }
      });
    },
    [tilt],
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<T>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  }, []);

  return { onPointerMove, onPointerLeave };
}
