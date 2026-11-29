"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero illustration: one product shown as four stacked layers
 * (idea, design, code, live) that lift apart on load and tilt with the pointer.
 * Pure CSS 3D, so there is no image or WebGL payload.
 */
const layers = [
  { label: "Idea", lift: 0 },
  { label: "Design", lift: 92 },
  { label: "Code", lift: 184 },
  { label: "Live", lift: 276 },
];

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setOpen(1), 350);
    return () => clearTimeout(t);
  }, []);

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--tilt-x", `${-y * 8}deg`);
    el.style.setProperty("--tilt-z", `${x * 10}deg`);
  };
  const onLeave = () => {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-z", "0deg");
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      role="img"
      aria-label="Illustration of a product built in layers: an idea sketch, a design, code, and the finished live app"
      className="relative mx-auto grid h-[440px] w-full max-w-[560px] place-items-center sm:h-[600px]"
      style={{ perspective: "1600px", ["--open" as string]: open }}
    >
      <div className="absolute left-1/2 top-[62%] h-56 w-80 -translate-x-1/2 rounded-full bg-electric/40 blur-[90px]" />
      <div className="absolute left-[58%] top-[35%] size-56 -translate-x-1/2 rounded-full bg-violet/30 blur-[90px]" />

      <div className="iso-stage relative h-[230px] w-[330px] origin-center scale-[0.78] sm:scale-100 sm:translate-y-20 xl:scale-[1.18]">
        {/* Idea: wireframe sketch */}
        <Layer lift={layers[0].lift} label={layers[0].label} className="border-dashed border-white/40 bg-navy/70">
          <div className="grid h-full grid-cols-3 gap-2.5 p-4 pt-9">
            <div className="col-span-1 rounded-md border border-dashed border-white/25" />
            <div className="col-span-2 rounded-md border border-dashed border-white/25" />
            <div className="col-span-3 rounded-md border border-dashed border-white/25" />
          </div>
        </Layer>

        {/* Design: colored layout blocks */}
        <Layer lift={layers[1].lift} label={layers[1].label} className="border-violet/60 bg-[#1a1640]/90">
          <div className="grid h-full grid-cols-3 gap-2.5 p-4 pt-9">
            <div className="col-span-1 rounded-md bg-violet/50" />
            <div className="col-span-2 rounded-md bg-linear-to-r from-electric/60 to-violet/40" />
            <div className="col-span-3 flex items-end gap-1.5 rounded-md bg-white/10 p-2">
              {[40, 65, 50, 85, 70, 95].map((h, i) => (
                <span key={i} className="flex-1 rounded-sm bg-white/40" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </Layer>

        {/* Code */}
        <Layer lift={layers[2].lift} label={layers[2].label} className="border-electric/60 bg-ink/95">
          <pre className="p-4 pt-9 font-mono text-[10.5px] leading-[1.7] text-mist">
            <span className="text-violet">export async function</span> <span className="text-snow">launch</span>
            {"(idea) {\n"}
            {"  "}
            <span className="text-violet">const</span> plan = <span className="text-violet">await</span>{" "}
            <span className="text-electric">discover</span>
            {"(idea);\n"}
            {"  "}
            <span className="text-violet">const</span> ui = <span className="text-violet">await</span>{" "}
            <span className="text-electric">design</span>
            {"(plan);\n"}
            {"  "}
            <span className="text-violet">const</span> app = <span className="text-violet">await</span>{" "}
            <span className="text-electric">build</span>
            {"(ui);\n"}
            {"  "}
            <span className="text-violet">await</span> <span className="text-electric">test</span>
            {"(app);\n"}
            {"  "}
            <span className="text-violet">return</span> <span className="text-electric">ship</span>
            {"(app);\n}"}
          </pre>
        </Layer>

        {/* Live: finished product */}
        <Layer lift={layers[3].lift} label={layers[3].label} live className="border-white/30 bg-panel/90 shadow-[0_30px_80px_-10px_rgb(68_112_255/0.6)]">
          <div className="grid h-full grid-cols-3 gap-2.5 p-4 pt-9">
            <div className="col-span-1 space-y-1.5 rounded-md bg-white/10 p-2.5">
              <span className="block h-1.5 w-8 rounded-full bg-white/50" />
              <span className="block font-display text-xl font-semibold text-white">98%</span>
              <span className="block h-1.5 w-12 rounded-full bg-emerald-400/80" />
            </div>
            <div className="col-span-2 rounded-md bg-linear-to-br from-electric to-violet p-2.5">
              <span className="block h-1.5 w-14 rounded-full bg-white/70" />
              <span className="mt-2 block h-1.5 w-24 rounded-full bg-white/40" />
              <span className="mt-4 block h-5 w-16 rounded-full bg-white" />
            </div>
            <div className="col-span-3 rounded-md bg-white/10 p-2">
              <svg viewBox="0 0 280 46" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="hv-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop stopColor="#4470ff" stopOpacity="0.7" />
                    <stop offset="1" stopColor="#4470ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0 38 C40 34 50 20 90 24 S150 36 180 16 S250 12 280 4 V46 H0Z" fill="url(#hv-fill)" />
                <path d="M0 38 C40 34 50 20 90 24 S150 36 180 16 S250 12 280 4" fill="none" stroke="white" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </Layer>
      </div>
    </div>
  );
}

function Layer({
  lift,
  label,
  live,
  className,
  children,
}: {
  lift: number;
  label: string;
  live?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="iso-layer" style={{ ["--lift" as string]: `${lift}px` }}>
      <div className={`relative h-full w-full overflow-hidden rounded-2xl border ${className ?? ""}`}>
        <span className="absolute left-4 top-3 flex items-center gap-1.5 text-[11px] font-medium text-snow/90">
          <span className={`size-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-white/40"}`} />
          {label}
        </span>
        {children}
      </div>
    </div>
  );
}
