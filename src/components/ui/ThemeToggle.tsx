"use client";

import { Moon, Sun } from "@phosphor-icons/react";
import clsx from "clsx";
import { useLayoutEffect, useState } from "react";

type Theme = "light" | "dark";

/** Must match the key read by the inline script in app/layout.tsx. */
export const THEME_KEY = "theme";

function stored(): Theme | null {
  try {
    const t = localStorage.getItem(THEME_KEY);
    return t === "light" || t === "dark" ? t : null;
  } catch {
    return null;
  }
}

const system = (): Theme => (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

/**
 * Light/dark switch. Until the visitor picks one, the site follows the system setting
 * (and keeps following it if that changes). The new theme spreads out in a circle from
 * the button using the View Transitions API; browsers without it, or visitors who prefer
 * reduced motion, get an instant switch.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // The inline script has already set data-theme; the server render assumes light.
  const [theme, setTheme] = useState<Theme>("light");

  useLayoutEffect(() => {
    const root = document.documentElement;
    // Re-apply after React's dev-mode remount clears the attribute (no-op in production).
    const initial = stored() ?? system();
    root.dataset.theme = initial;
    setTheme(initial);

    const media = matchMedia("(prefers-color-scheme: dark)");
    const onSystem = () => {
      if (stored()) return;
      const next = system();
      root.dataset.theme = next;
      setTheme(next);
    };
    media.addEventListener("change", onSystem);
    return () => media.removeEventListener("change", onSystem);
  }, []);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    // Save first, so the choice sticks even if the page is left mid-animation.
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    const apply = () => {
      root.dataset.theme = next;
      setTheme(next);
    };

    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) return apply();

    const r = e.currentTarget.getBoundingClientRect();
    root.style.setProperty("--tx", `${r.left + r.width / 2}px`);
    root.style.setProperty("--ty", `${r.top + r.height / 2}px`);
    root.dataset.themeSwitch = "";
    document.startViewTransition(apply).finished.finally(() => delete root.dataset.themeSwitch);
  }

  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Light theme" : "Dark theme"}
      className={clsx(
        "group relative grid size-11 place-items-center overflow-hidden rounded-full border border-line bg-white/60 text-fg backdrop-blur transition-colors duration-300 hover:bg-raised",
        className,
      )}
    >
      {/* Both icons sit in the same cell; the inactive one rotates away. */}
      <Sun
        size={19}
        weight="duotone"
        aria-hidden="true"
        className={clsx(
          "col-start-1 row-start-1 transition duration-500 ease-out-soft",
          dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100 group-hover:rotate-45",
        )}
      />
      <Moon
        size={18}
        weight="duotone"
        aria-hidden="true"
        className={clsx(
          "col-start-1 row-start-1 transition duration-500 ease-out-soft",
          dark ? "rotate-0 scale-100 opacity-100 group-hover:-rotate-12" : "-rotate-90 scale-50 opacity-0",
        )}
      />
    </button>
  );
}
