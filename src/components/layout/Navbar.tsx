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

/** Full-width white navigation bar. Slides away on scroll down, returns on scroll up. */
export function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > 240 && y > previous);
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
        className="fixed inset-x-0 top-4 z-50 px-4 sm:top-6 sm:px-8"
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between rounded-full border border-line bg-white/90 pl-6 pr-2.5 shadow-[0_16px_40px_-24px_rgb(0_0_0/0.45)] backdrop-blur-xl">
          <Logo />

          <nav aria-label="Main" className="hidden items-center lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={clsx(
                  "relative rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors",
                  isActive(link.href) ? "text-electric" : "text-fg/75 hover:text-electric",
                )}
              >
                {isActive(link.href) && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-fg/[0.07]"
                    transition={{ duration: 0.45, ease }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href="/contact" size="md" className="hidden sm:inline-flex">
              Let&apos;s Talk
            </ButtonLink>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full bg-fg/[0.06] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-5">
                <span className={clsx("absolute left-0 h-0.5 w-5 rounded bg-fg transition-all duration-300", open ? "top-1.5 rotate-45" : "top-0")} />
                <span className={clsx("absolute left-0 h-0.5 w-5 rounded bg-fg transition-all duration-300", open ? "top-1.5 -rotate-45" : "top-3")} />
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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-page px-6 pb-8 pt-24 lg:hidden"
          >
            <ul className="relative">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08 + i * 0.04, ease }}
                  >
                    <Link
                      href={link.href}
                      aria-current={isActive(link.href) ? "page" : undefined}
                      className={clsx("display block py-2.5 text-4xl", isActive(link.href) ? "text-electric" : "text-fg")}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <div className="relative mt-auto pt-10">
              <a href={`mailto:${site.email}`} className="text-lg text-muted">
                {site.email}
              </a>
              <ButtonLink href="/contact" className="mt-5 w-full">
                Let&apos;s Talk
              </ButtonLink>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
