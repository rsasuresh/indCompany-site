import Image from "next/image";
import type { Project } from "@/content/projects";

/**
 * Cover for a project card. Uses the project's screenshot when `image` is set,
 * otherwise draws a lightweight interface illustration tinted with the project's hue.
 */
export function ProjectArt({ project }: { project: Project }) {
  const { hue, art } = project;
  const bg = `linear-gradient(135deg, hsl(${hue} 80% 22%), hsl(${hue + 40} 70% 12%))`;
  const accent = `hsl(${hue} 95% 68%)`;
  const accent2 = `hsl(${hue + 45} 90% 70%)`;

  if (project.image) {
    return (
      <div className="relative aspect-[16/11] overflow-hidden">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition duration-700 ease-out-soft group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/11] overflow-hidden" style={{ background: bg }} aria-hidden="true">
      <div
        className="absolute -right-10 -top-16 size-64 rounded-full opacity-60 blur-3xl"
        style={{ background: accent2 }}
      />
      <div className="absolute inset-0 grid place-items-center transition duration-700 ease-out-soft group-hover:scale-[1.04]">
        {art === "dashboard" && (
          <div className="glass flex h-[70%] w-[78%] gap-3 rounded-xl p-3 shadow-2xl">
            <div className="flex w-1/5 flex-col gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: accent }} />
              {[1, 2, 3, 4].map((i) => (
                <span key={i} className="h-1.5 rounded-full bg-white/25" />
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-2.5">
              <div className="grid grid-cols-3 gap-2">
                {[accent, "rgb(255 255 255 / .18)", "rgb(255 255 255 / .18)"].map((c, i) => (
                  <span key={i} className="h-10 rounded-md" style={{ background: c }} />
                ))}
              </div>
              <div className="flex flex-1 items-end gap-1.5 rounded-md bg-white/10 p-2">
                {[35, 55, 45, 70, 60, 88, 76, 95].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i > 5 ? accent2 : "rgb(255 255 255 / .35)" }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {art === "phone" && (
          <div className="flex h-[86%] translate-y-[12%] gap-5">
            {[0, 1].map((n) => (
              <div
                key={n}
                className={`glass flex aspect-[9/17] h-full flex-col gap-2 rounded-[1.4rem] p-2.5 shadow-2xl ${n ? "translate-y-8" : ""}`}
              >
                <span className="mx-auto h-1.5 w-10 rounded-full bg-white/30" />
                <span className="h-1/3 rounded-xl" style={{ background: n ? accent2 : accent }} />
                {[1, 2, 3].map((i) => (
                  <span key={i} className="flex items-center gap-2 rounded-lg bg-white/10 p-2">
                    <span className="size-4 rounded-full bg-white/40" />
                    <span className="h-1.5 flex-1 rounded-full bg-white/30" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        )}

        {art === "chat" && (
          <div className="glass flex h-[72%] w-[70%] flex-col gap-2.5 rounded-xl p-4 shadow-2xl">
            <span className="h-7 w-2/3 rounded-2xl rounded-bl-sm bg-white/20" />
            <span className="h-7 w-1/2 self-end rounded-2xl rounded-br-sm" style={{ background: accent }} />
            <span className="h-12 w-3/4 rounded-2xl rounded-bl-sm bg-white/20" />
            <span className="mt-auto flex h-8 items-center gap-2 rounded-full bg-white/10 px-3">
              <span className="h-1.5 flex-1 rounded-full bg-white/25" />
              <span className="size-4 rounded-full" style={{ background: accent2 }} />
            </span>
          </div>
        )}

        {art === "chart" && (
          <div className="glass h-[70%] w-[78%] rounded-xl p-4 shadow-2xl">
            <div className="flex gap-2">
              <span className="h-2 w-16 rounded-full bg-white/40" />
              <span className="ml-auto h-2 w-8 rounded-full" style={{ background: accent }} />
            </div>
            <svg viewBox="0 0 300 120" className="mt-3 h-[80%] w-full" preserveAspectRatio="none">
              {[30, 60, 90].map((y) => (
                <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity=".12" />
              ))}
              <path d="M0 100 C40 92 60 60 100 66 S160 96 200 48 S260 30 300 12" fill="none" stroke={accent} strokeWidth="3" />
              <path d="M0 108 C50 104 70 86 110 88 S180 104 220 78 S270 66 300 58" fill="none" stroke={accent2} strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" />
              <circle cx="200" cy="48" r="5" fill="white" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}
