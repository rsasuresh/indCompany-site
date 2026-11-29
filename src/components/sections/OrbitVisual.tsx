import { BrainCircuit, Cloud, CodeXml, PenTool, Smartphone, type LucideIcon } from "lucide-react";

const inner: LucideIcon[] = [CodeXml, PenTool, Smartphone];
const outer: LucideIcon[] = [BrainCircuit, Cloud, CodeXml, Smartphone, PenTool];

/**
 * Animated emblem: our disciplines orbiting a shared core, drawn in CSS 3D.
 * To use a team or office photo here instead, replace this component with
 *   <Image src="/about.jpg" alt="..." fill className="rounded-[2.5rem] object-cover" />
 */
export function OrbitVisual() {
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[560px]" style={{ perspective: "1200px" }}>
      <div className="absolute inset-[12%] rounded-full bg-electric/20 blur-[90px]" />
      <div className="absolute inset-[30%] rounded-full bg-violet/25 blur-[70px]" />

      <div className="absolute inset-0" style={{ transform: "rotateX(62deg) rotateZ(-18deg)", transformStyle: "preserve-3d" }}>
        <Ring size="100%" icons={outer} className="animate-spin-slower" />
        <Ring size="62%" icons={inner} className="animate-spin-slow" />
        <div className="absolute inset-[38%] rounded-full border border-fg/10" />
      </div>

      {/* Core */}
      <div className="animate-float absolute left-1/2 top-1/2 -ml-14 -mt-14 grid size-28 place-items-center rounded-[2rem] bg-linear-to-br from-electric to-violet shadow-[0_30px_80px_-10px_rgb(80_90_255/0.6),inset_0_1px_0_rgb(255_255_255/0.4)]">
        <svg width="54" height="54" viewBox="0 0 30 30" fill="none">
          <path d="M9 21V9l12 12V9" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function Ring({ size, icons, className }: { size: string; icons: LucideIcon[]; className: string }) {
  return (
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: size, height: size, transformStyle: "preserve-3d" }}>
      <div className={`relative h-full w-full rounded-full border border-fg/15 ${className}`} style={{ transformStyle: "preserve-3d" }}>
        {icons.map((Icon, i) => {
          const angle = (i / icons.length) * 360;
          return (
            <div key={i} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)`, transformStyle: "preserve-3d" }}>
              <span
                className="absolute left-1/2 top-0 -ml-7 -mt-7 grid size-14 place-items-center rounded-2xl border border-line bg-white text-electric shadow-[0_12px_30px_-12px_rgb(47_91_255/0.5)]"
                style={{ transform: "rotateX(-62deg)" }}
              >
                <Icon size={24} strokeWidth={1.5} />
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
