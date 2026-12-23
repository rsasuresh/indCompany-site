import Image from "next/image";
import type { Project } from "@/content/projects";

/**
 * Cover for a project card. Uses the project's screenshot when `image` is set;
 * otherwise draws a soft gradient canvas, tinted with the project's hue, holding
 * an abstract white interface (no real data, so nothing needs fact-checking).
 */
export function ProjectArt({ project, className }: { project: Project; className?: string }) {
  const { hue, art, title } = project;
  const accent = `hsl(${hue} 90% 58%)`;
  const accent2 = `hsl(${hue + 45} 90% 64%)`;
  const soft = `hsl(${hue} 90% 58% / 0.14)`;

  if (project.image) {
    return (
      <div className={`relative overflow-hidden ${className ?? ""}`}>
        <Image
          src={project.image}
          alt={`${title} interface`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-1000 ease-out-soft group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const windowBar = (
    <div className="flex items-center gap-[0.5em] border-b border-line px-[1.2em] py-[0.9em]">
      <span className="size-[0.75em] rounded-full bg-black/15" />
      <span className="size-[0.75em] rounded-full bg-black/15" />
      <span className="size-[0.75em] rounded-full bg-black/15" />
      <span className="ml-[1em] h-[0.7em] w-[22%] rounded-full bg-black/10" />
    </div>
  );
  const windowClass =
    "w-[80%] overflow-hidden rounded-[1.4em] border border-white/80 bg-white shadow-[0_2.5em_4.5em_-2em_rgb(16_18_30/0.3)]";

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden [container-type:inline-size] ${className ?? ""}`}
      style={{
        background: `radial-gradient(60% 80% at 12% 12%, hsl(${hue} 85% 82%) 0%, transparent 62%), radial-gradient(60% 80% at 92% 18%, hsl(${hue + 45} 80% 85%) 0%, transparent 62%), radial-gradient(70% 70% at 60% 112%, hsl(${hue - 40} 75% 86%) 0%, transparent 60%), hsl(${hue} 45% 95%)`,
      }}
    >
      <div
        className="absolute inset-0 grid place-items-center transition duration-1000 ease-out-soft group-hover:scale-[1.03]"
        style={{ fontSize: "clamp(6px, 2cqw, 15px)" }}
      >
        {art === "dashboard" && (
          <div className={windowClass}>
            {windowBar}
            <div className="grid grid-cols-[22%_1fr] gap-[1.2em] p-[1.2em]">
              <div className="space-y-[0.7em]">
                <span className="block h-[1.8em] rounded-[0.6em]" style={{ background: accent }} />
                {[80, 65, 72, 50].map((w) => (
                  <span key={w} className="block h-[0.65em] rounded-full bg-black/12" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="space-y-[1em]">
                <div className="grid grid-cols-3 gap-[0.8em]">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="rounded-[0.8em] p-[0.9em]" style={{ background: soft }}>
                      <span className="block h-[0.5em] w-[55%] rounded-full bg-black/25" />
                      <span className="mt-[0.7em] block h-[1.1em] w-[40%] rounded-full bg-black/75" />
                    </div>
                  ))}
                </div>
                <div className="flex h-[9em] items-end gap-[0.6em] rounded-[0.8em] border border-line p-[0.9em]">
                  {[35, 52, 44, 68, 58, 74, 66, 88, 80, 96].map((h, i) => (
                    <span key={i} className="flex-1 rounded-t-[0.3em]" style={{ height: `${h}%`, background: i > 6 ? accent : soft }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {art === "phone" && (
          <div className="flex h-[88%] translate-y-[12%] items-start gap-[2.2em]">
            {[accent, accent2].map((color, n) => (
              <div
                key={n}
                className={`aspect-[9/18.5] h-full rounded-[2.4em] border-[0.35em] border-neutral-900 bg-white p-[0.9em] shadow-[0_3em_5em_-2em_rgb(20_30_90/0.5)] ${n ? "translate-y-[3em]" : ""}`}
              >
                <span className="mx-auto block h-[0.5em] w-[32%] rounded-full bg-black/80" />
                <span className="mt-[1em] block h-[30%] rounded-[1.1em]" style={{ background: `linear-gradient(135deg, ${color}, ${n ? accent : accent2})` }} />
                {[0, 1, 2].map((i) => (
                  <span key={i} className="mt-[0.8em] flex items-center gap-[0.7em] rounded-[0.9em] border border-line p-[0.7em]">
                    <span className="size-[1.6em] shrink-0 rounded-full" style={{ background: soft }} />
                    <span className="h-[0.55em] flex-1 rounded-full bg-black/15" />
                  </span>
                ))}
                <span className="mt-[0.9em] block h-[2em] rounded-full bg-neutral-900" />
              </div>
            ))}
          </div>
        )}

        {art === "chat" && (
          <div className={windowClass}>
            {windowBar}
            <div className="grid grid-cols-[1fr_1.15fr] gap-[1.2em] p-[1.2em]">
              <div className="space-y-[0.6em] rounded-[0.9em] border border-line p-[1em]">
                {[90, 100, 70, 95, 60, 100, 85, 45].map((w, i) => (
                  <span
                    key={i}
                    className="block h-[0.6em] rounded-full"
                    style={{ width: `${w}%`, background: i === 2 || i === 5 ? accent : "rgb(10 16 36 / 0.12)" }}
                  />
                ))}
              </div>
              <div className="flex flex-col gap-[0.8em]">
                <span className="h-[2.6em] w-[72%] rounded-[1.1em] rounded-bl-[0.3em] bg-black/8" />
                <span className="h-[4.2em] w-[82%] self-end rounded-[1.1em] rounded-br-[0.3em]" style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }} />
                <span className="h-[2.6em] w-[58%] rounded-[1.1em] rounded-bl-[0.3em] bg-black/8" />
                <span className="mt-auto flex h-[2.6em] items-center gap-[0.7em] rounded-full border border-line px-[1em]">
                  <span className="h-[0.55em] flex-1 rounded-full bg-black/12" />
                  <span className="size-[1.4em] rounded-full" style={{ background: accent }} />
                </span>
              </div>
            </div>
          </div>
        )}

        {art === "chart" && (
          <div className={windowClass}>
            {windowBar}
            <div className="p-[1.2em]">
              <div className="flex items-center gap-[0.6em]">
                <span className="h-[0.9em] w-[26%] rounded-full bg-black/75" />
                <span className="ml-auto h-[1.7em] w-[12%] rounded-full bg-black/8" />
                <span className="h-[1.7em] w-[12%] rounded-full" style={{ background: accent }} />
              </div>
              <svg viewBox="0 0 300 110" className="mt-[1em] w-full" preserveAspectRatio="none">
                {[25, 55, 85].map((y) => (
                  <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#0a1024" strokeOpacity=".07" />
                ))}
                <path d="M0 92 C40 84 60 52 100 58 S160 88 200 40 S260 22 300 8 V110 H0Z" fill={accent} fillOpacity=".14" />
                <path d="M0 92 C40 84 60 52 100 58 S160 88 200 40 S260 22 300 8" fill="none" stroke={accent} strokeWidth="3" strokeLinecap="round" />
                <path d="M0 100 C50 96 70 78 110 80 S180 96 220 70 S270 58 300 50" fill="none" stroke={accent2} strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
                <circle cx="200" cy="40" r="5" fill="white" stroke={accent} strokeWidth="3" />
              </svg>
              <div className="mt-[0.8em] grid grid-cols-3 gap-[0.8em]">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-[0.8em] p-[0.9em]" style={{ background: soft }}>
                    <span className="block h-[0.5em] w-[55%] rounded-full bg-black/25" />
                    <span className="mt-[0.7em] block h-[1.1em] w-[40%] rounded-full bg-black/75" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
