"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/content/services";

/** One framed sheet of service cells. A soft light follows the pointer across each cell. */
export function ServicesGrid() {
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <ul className="grid overflow-hidden rounded-[2rem] border border-line bg-line gap-px sm:grid-cols-2 lg:grid-cols-4">
      {services.map((s) => (
        <li key={s.slug} className="bg-navy">
          <Link
            href={`/services#${s.slug}`}
            onPointerMove={onMove}
            className="group relative flex h-full min-h-64 flex-col p-7 transition-colors duration-500 hover:bg-panel focus-visible:bg-panel focus-visible:outline-offset-[-3px]"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(320px circle at var(--mx, 50%) var(--my, 0%), rgb(110 130 255 / 0.22), transparent 65%)",
              }}
            />
            <span className="relative grid size-12 place-items-center rounded-xl border border-line bg-white/5 text-snow transition duration-500 ease-out-soft group-hover:-translate-y-1 group-hover:border-transparent group-hover:bg-linear-to-br group-hover:from-electric group-hover:to-violet group-hover:shadow-[0_10px_30px_-6px_rgb(68_112_255/0.8)]">
              <s.icon size={22} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3 className="relative mt-8 text-xl font-semibold leading-snug text-snow">{s.title}</h3>
            <p className="relative mt-2.5 text-[15px] leading-relaxed text-mist">{s.summary}</p>
            <ArrowUpRight
              size={20}
              aria-hidden="true"
              className="absolute right-6 top-7 -translate-x-1 translate-y-1 text-mist opacity-0 transition duration-500 ease-out-soft group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
