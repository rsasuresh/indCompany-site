import Image from "next/image";
import type { Project } from "@/content/projects";

/**
 * Cover for a project card. Uses the project's screenshot when `image` is set;
 * otherwise renders a detailed interface mock-up tinted with the project's hue.
 */
export function ProjectArt({ project }: { project: Project }) {
  const { hue, art, title } = project;
  const accent = `hsl(${hue} 95% 66%)`;
  const accent2 = `hsl(${hue + 50} 90% 70%)`;

  if (project.image) {
    return (
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={project.image}
          alt={`${title} screenshot`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition duration-1000 ease-out-soft group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mock relative aspect-[4/3] overflow-hidden leading-tight text-white/80"
      style={{ background: `radial-gradient(120% 90% at 80% 0%, hsl(${hue + 40} 85% 34%), hsl(${hue} 80% 14%) 55%, #060817)` }}
    >
      <div className="absolute -left-16 bottom-0 size-72 rounded-full opacity-50 blur-[80px]" style={{ background: accent }} />

      <div className="absolute inset-0 grid place-items-center transition duration-1000 ease-out-soft group-hover:scale-[1.025]">
        {art === "phone" ? (
          <div className="flex h-[92%] translate-y-[14%] items-start gap-6">
            <Phone tilt="-rotate-6">
              <p className="text-[1.2em] font-semibold text-white">Good morning</p>
              <div className="mt-2 rounded-2xl p-3 text-white" style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}>
                <p className="opacity-80">Next appointment</p>
                <p className="mt-1 text-[1.35em] font-semibold">10:30 today</p>
                <p className="mt-3 w-fit rounded-full bg-white/25 px-2.5 py-1">Join call</p>
              </div>
              {["Dr. placeholder", "Lab results", "Prescriptions"].map((t) => (
                <div key={t} className="mt-2 flex items-center gap-2 rounded-xl bg-white/8 p-2">
                  <span className="size-6 rounded-full" style={{ background: accent, opacity: 0.7 }} />
                  <span className="flex-1">{t}</span>
                  <span className="opacity-50">›</span>
                </div>
              ))}
            </Phone>
            <Phone tilt="rotate-3 translate-y-10">
              <p className="text-[1.2em] font-semibold text-white">This week</p>
              <div className="mt-2 flex h-20 items-end gap-1.5 rounded-2xl bg-white/8 p-2.5">
                {[40, 70, 55, 90, 62, 80, 48].map((h, i) => (
                  <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 3 ? accent2 : "rgb(255 255 255 / .3)" }} />
                ))}
              </div>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-white/8 p-2">
                  <p className="opacity-60">Orders</p>
                  <p className="text-[1.35em] font-semibold text-white">128</p>
                </div>
                <div className="rounded-xl bg-white/8 p-2">
                  <p className="opacity-60">Synced</p>
                  <p className="text-[1.35em] font-semibold text-white">100%</p>
                </div>
              </div>
              <p className="mt-2 rounded-full py-2 text-center font-medium text-white" style={{ background: accent }}>
                New order
              </p>
            </Phone>
          </div>
        ) : (
          <div className="glass-dark w-[84%] -rotate-2 overflow-hidden rounded-xl shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)]">
            {/* window bar */}
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="size-2 rounded-full bg-white/30" />
              <span className="size-2 rounded-full bg-white/30" />
              <span className="size-2 rounded-full bg-white/30" />
              <span className="ml-3 rounded-md bg-white/8 px-6 py-0.5 text-[0.9em] text-white/60">{title}</span>
            </div>

            {art === "dashboard" && (
              <div className="flex gap-3 p-3">
                <ul className="w-[22%] space-y-1.5">
                  {["Overview", "Invoices", "Clients", "Reports", "Settings"].map((t, i) => (
                    <li key={t} className={`rounded-md px-2 py-1.5 ${i === 0 ? "text-white" : "opacity-60"}`} style={i === 0 ? { background: accent } : undefined}>
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="flex-1 space-y-2.5">
                  <div className="grid grid-cols-3 gap-2">
                    {[["Revenue", "84.2k"], ["Outstanding", "12.6k"], ["Paid on time", "94%"]].map(([k, v]) => (
                      <div key={k} className="rounded-lg bg-white/8 p-2">
                        <p className="opacity-60">{k}</p>
                        <p className="mt-0.5 text-[1.35em] font-semibold text-white">{v}</p>
                      </div>
                    ))}
                  </div>
                  <div className="flex h-24 items-end gap-1.5 rounded-lg bg-white/8 p-2.5">
                    {[35, 52, 44, 68, 58, 74, 66, 88, 80, 96].map((h, i) => (
                      <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i > 6 ? accent2 : "rgb(255 255 255 / .3)" }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {art === "chat" && (
              <div className="grid grid-cols-[1fr_1.1fr] gap-3 p-3">
                <div className="space-y-1.5 rounded-lg bg-white/90 p-3 text-slate-400">
                  <p className="font-semibold text-slate-700">Agreement.pdf</p>
                  {[90, 100, 70, 95, 60, 100, 85, 40].map((w, i) => (
                    <span key={i} className="block h-1.5 rounded-full" style={{ width: `${w}%`, background: i === 2 || i === 5 ? accent : "#cbd5e1" }} />
                  ))}
                </div>
                <div className="space-y-2">
                  <p className="w-fit rounded-xl rounded-bl-sm bg-white/12 px-3 py-2">What is the notice period?</p>
                  <p className="rounded-xl rounded-br-sm px-3 py-2 text-white" style={{ background: accent }}>
                    60 days, clause 9.2. Flagged: longer than your standard 30.
                  </p>
                  <div className="flex gap-1.5">
                    {["Key terms", "Risks", "Dates"].map((t) => (
                      <span key={t} className="rounded-full border border-white/20 px-2 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {art === "chart" && (
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <p className="text-[1.2em] font-semibold text-white">Live overview</p>
                  <div className="flex gap-1.5">
                    {["Day", "Week", "Month"].map((t, i) => (
                      <span key={t} className="rounded-full px-2 py-1" style={i === 1 ? { background: accent, color: "white" } : { background: "rgb(255 255 255 / .08)" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <svg viewBox="0 0 300 110" className="mt-2 h-28 w-full" preserveAspectRatio="none">
                  {[25, 55, 85].map((y) => (
                    <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="white" strokeOpacity=".1" />
                  ))}
                  <path d="M0 92 C40 84 60 52 100 58 S160 88 200 40 S260 22 300 8 V110 H0Z" fill={accent} fillOpacity=".18" />
                  <path d="M0 92 C40 84 60 52 100 58 S160 88 200 40 S260 22 300 8" fill="none" stroke={accent} strokeWidth="2.5" />
                  <path d="M0 100 C50 96 70 78 110 80 S180 96 220 70 S270 58 300 50" fill="none" stroke={accent2} strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
                  <circle cx="200" cy="40" r="4.5" fill="white" />
                </svg>
                <div className="mt-1 grid grid-cols-3 gap-2">
                  {[["In transit", "42"], ["Delivered", "318"], ["Forecast", "+12%"]].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-white/8 p-2">
                      <p className="opacity-60">{k}</p>
                      <p className="text-[1.3em] font-semibold text-white">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Phone({ children, tilt }: { children: React.ReactNode; tilt: string }) {
  return (
    <div className={`glass-dark aspect-[9/18.5] h-full rounded-[2rem] p-2 shadow-[0_40px_80px_-20px_rgb(0_0_0/0.8)] ${tilt}`}>
      <div className="h-full overflow-hidden rounded-[1.5rem] bg-[#03040a]/70 p-3">
        <span className="mx-auto mb-3 block h-1.5 w-12 rounded-full bg-white/25" />
        {children}
      </div>
    </div>
  );
}
