"use client";

import clsx from "clsx";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { navLinks, site } from "@/config/site";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Paper navigation bar across the top. It gains a hairline and frosted paper once the page
 * scrolls, slides away on scroll down and returns on scroll up.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > previous);
    setScrolled(y > 16);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden && !open ? "-110%" : 0 }}
        transition={{ duration: 0.6, ease }}
        className={clsx(
          "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500",
          scrolled && !open ? "border-line bg-page/80 backdrop-blur-xl" : "border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-18 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Logo onDark={open} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={clsx(
                  "group relative px-3.5 py-2 text-[0.95rem] font-medium transition-colors",
                  isActive(link.href) ? "text-fg" : "text-fg/60 hover:text-fg",
                )}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={clsx(
                    "absolute inset-x-3.5 bottom-1 h-[2px] origin-left bg-electric transition-transform duration-500 ease-out-soft",
                    isActive(link.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="/contact" size="md" className={clsx("hidden sm:inline-flex", open && "invisible")}>
              Let&apos;s Talk
            </ButtonLink>
            <button
              type="button"
              className={clsx(
                "grid size-11 place-items-center rounded-full border-[1.5px] lg:hidden",
                open ? "border-page/40 text-page" : "border-fg text-fg",
              )}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span className={clsx("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={clsx("absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-stage px-6 pb-8 pt-28 text-page lg:hidden"
          >
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-page/15">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.04, ease }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className="flex items-baseline justify-between py-4"
                    >
                      <span className={clsx("display text-4xl", isActive(link.href) && "accent-word")}>{link.label}</span>
                      <span className="font-mono text-xs text-page/40">{String(i + 1).padStart(2, "0")}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <a href={`mailto:${site.email}`} className="text-lg text-page/60">
                {site.email}
              </a>
              <ButtonLink href="/contact" variant="light" className="mt-5 w-full" arrow>
                Let&apos;s Talk
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
