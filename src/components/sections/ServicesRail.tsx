"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { RiseText } from "@/components/ui/Reveal";
import { services } from "@/content/services";

/**
 * Services as a horizontal reel. On large screens the section pins and vertical
 * scrolling moves the cards sideways; on small screens it is a swipeable row.
 */
export function ServicesRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const measure = () => {
      const pinned = window.matchMedia("(min-width: 1024px)").matches;
      setDistance(pinned && track.current ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (track.current) observer.observe(track.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useSpring(useTransform(scrollYProgress, [0, 1], [0, -distance]), { stiffness: 120, damping: 26, mass: 0.4 });
  const bar = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <section
      id="services"
      ref={section}
      className="relative"
      style={{ height: distance ? `calc(100svh + ${distance}px)` : undefined }}
    >
      <div className="flex flex-col justify-center max-lg:section-y lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden lg:py-0">
        <div className="flex items-end justify-between gap-8 px-5 sm:px-8 lg:px-12">
          <RiseText text="Our services" className="display text-5xl text-fg sm:text-7xl lg:text-[6.24rem]" />
          <p className="hidden max-w-xs pb-3 text-lg text-muted md:block">
            One team for the whole job. Bring us in for a single piece or hand us the product end to end.
          </p>
        </div>

        <motion.ul
          ref={track}
          style={{ x: distance ? x : 0 }}
          className="no-scrollbar mt-12 flex w-full snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-12"
        >
          {services.map((s) => (
            <li key={s.slug} className="w-[82vw] shrink-0 snap-center sm:w-[420px] lg:w-[440px]">
              <Link
                href={`/services#${s.slug}`}
                className="group relative flex h-[26rem] flex-col justify-between overflow-hidden rounded-[2.25rem] card p-9 transition-colors duration-500 hover:border-electric/40 lg:h-[min(30rem,52svh)]"
              >
                {/* glow that swells on hover */}
                <span
                  aria-hidden="true"
                  className="absolute -right-24 -top-24 size-72 rounded-full bg-linear-to-br from-electric to-violet opacity-15 blur-[70px] transition duration-700 ease-out-soft group-hover:scale-150 group-hover:opacity-35"
                />
                {/* oversized ghost icon */}
                <s.icon
                  aria-hidden="true"
                  strokeWidth={0.6}
                  className="absolute -bottom-10 -right-10 size-64 text-fg/[0.05] transition duration-700 ease-out-soft group-hover:-translate-x-3 group-hover:-translate-y-3 group-hover:text-electric/15"
                />

                <div className="relative flex items-start justify-between">
                  <span className="grid size-16 place-items-center rounded-2xl bg-fg/8 text-fg ring-1 ring-line transition duration-500 ease-out-soft group-hover:bg-linear-to-br group-hover:from-electric group-hover:to-violet group-hover:text-white group-hover:ring-0 group-hover:shadow-[0_14px_40px_-8px_rgb(68_112_255/0.9)]">
                    <s.icon size={30} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <span className="grid size-12 place-items-center rounded-full border border-line text-muted transition duration-500 ease-out-soft group-hover:rotate-45 group-hover:border-fg/40 group-hover:text-fg">
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </span>
                </div>

                <div className="relative">
                  <h3 className="display text-[1.95rem] text-fg">{s.title}</h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted">{s.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </motion.ul>

        {/* reel progress, large screens only */}
        <div aria-hidden="true" className="mx-12 mt-12 hidden h-px bg-fg/10 lg:block">
          <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-linear-to-r from-electric to-violet" />
        </div>
      </div>
    </section>
  );
}
