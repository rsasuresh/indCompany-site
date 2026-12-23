"use client";

import clsx from "clsx";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { navLinks, site } from "@/config/site";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Floating navigation pill. It tightens into a frosted white capsule with a soft shadow
 * once the page scrolls; the current page is marked with a black pill.
 */
export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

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
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
        <div
          className={clsx(
            "mx-auto flex h-16 w-full items-center justify-between rounded-full border pl-5 pr-2 transition-[max-width,background-color,border-color,box-shadow] duration-700 ease-out-soft sm:pl-6",
            scrolled || open
              ? "max-w-5xl border-line bg-white/80 shadow-float backdrop-blur-xl backdrop-saturate-150"
              : "max-w-7xl border-transparent bg-transparent",
          )}
        >
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={clsx(
                  "rounded-full px-4 py-2 text-[0.92rem] font-medium transition-colors duration-200",
                  isActive(link.href) ? "bg-fg text-white" : "text-fg/65 hover:bg-raised hover:text-fg",
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ButtonLink href="/contact" size="lg" className="hidden sm:inline-flex" arrow>
              Let&apos;s talk
            </ButtonLink>
            <button
              type="button"
              className="grid size-12 place-items-center rounded-full bg-fg text-white lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-2.5 w-4">
                <span className={clsx("absolute left-0 h-[1.5px] w-4 rounded bg-current transition-all duration-300", open ? "top-[4.5px] rotate-45" : "top-0")} />
                <span className={clsx("absolute left-0 h-[1.5px] w-4 rounded bg-current transition-all duration-300", open ? "top-[4.5px] -rotate-45" : "top-[9px]")} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-28 lg:hidden"
          >
            <ul>
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-line">
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 + i * 0.035, ease }}>
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={clsx("display block py-5 text-3xl", isActive(link.href) ? "accent-word" : "text-fg")}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <a href={`mailto:${site.email}`} className="text-muted">
                {site.email}
              </a>
              <ButtonLink href="/contact" size="xl" className="mt-5 w-full" arrow>
                Let&apos;s talk
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
