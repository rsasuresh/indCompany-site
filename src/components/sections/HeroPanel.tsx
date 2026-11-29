/** The product window shown in the hero: an illustrative dashboard, drawn in HTML and CSS. */
export function HeroPanel() {
  const nav = ["Overview", "Projects", "Releases", "Team", "Settings"];
  const stats = [
    ["Active projects", "12"],
    ["Releases this month", "38"],
    ["Uptime", "99.98%"],
    ["Avg. response", "1.2 h"],
  ];
  return (
    <div
      aria-hidden="true"
      className="mock overflow-hidden text-left rounded-[1.25rem] border border-white/10 bg-[#070b1c] text-white/75 shadow-[0_60px_120px_-40px_rgb(47_91_255/0.55),0_30px_60px_-30px_rgb(10_16_36/0.5)] sm:rounded-[1.75rem]"
    >
      <div>
        <div className="flex items-center gap-[0.6em] border-b border-white/10 px-[1.4em] py-[1em]">
          <span className="size-[0.8em] rounded-full bg-white/20" />
          <span className="size-[0.8em] rounded-full bg-white/20" />
          <span className="size-[0.8em] rounded-full bg-white/20" />
          <span className="mx-auto rounded-md bg-white/6 px-[3em] py-[0.3em] text-white/50">Your product</span>
        </div>

        <div className="grid grid-cols-[16%_1fr] bg-[radial-gradient(90%_70%_at_85%_0%,rgb(124_77_255/0.28),transparent_60%),radial-gradient(70%_60%_at_0%_100%,rgb(47_91_255/0.22),transparent_60%)]">
          <ul className="space-y-[0.4em] border-r border-white/10 p-[1.2em]">
            {nav.map((item, i) => (
              <li key={item} className={`rounded-md px-[0.9em] py-[0.6em] ${i === 0 ? "bg-white/10 text-white" : ""}`}>
                {item}
              </li>
            ))}
          </ul>

          <div className="space-y-[1.2em] p-[1.6em]">
            <div className="grid grid-cols-4 gap-[1em]">
              {stats.map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/8 bg-white/5 p-[1.1em]">
                  <p className="text-white/55">{label}</p>
                  <p className="mt-[0.3em] text-[1.9em] font-semibold tracking-tight text-white">{value}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-[1.7fr_1fr] gap-[1em]">
              <div className="rounded-xl border border-white/8 bg-white/5 p-[1.2em]">
                <p className="font-medium text-white">Delivery over time</p>
                <svg viewBox="0 0 600 190" className="mt-[0.8em] w-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="hp-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#5b7cff" stopOpacity="0.45" />
                      <stop offset="1" stopColor="#5b7cff" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hp-line" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#5b7cff" />
                      <stop offset="1" stopColor="#a98bff" />
                    </linearGradient>
                  </defs>
                  {[45, 95, 145].map((y) => (
                    <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="white" strokeOpacity=".07" />
                  ))}
                  <path d="M0 160 C70 150 100 110 170 116 S270 150 340 84 S470 60 600 18 V190 H0Z" fill="url(#hp-fill)" />
                  <path d="M0 160 C70 150 100 110 170 116 S270 150 340 84 S470 60 600 18" fill="none" stroke="url(#hp-line)" strokeWidth="3" />
                </svg>
              </div>
              <ul className="space-y-[0.7em] rounded-xl border border-white/8 bg-white/5 p-[1.2em]">
                <li className="font-medium text-white">This week</li>
                {["Design review", "API integration", "QA sign-off", "Release 2.4"].map((task, i) => (
                  <li key={task} className="flex items-center gap-[0.7em]">
                    <span className={`size-[0.7em] rounded-full ${i < 3 ? "bg-emerald-400" : "bg-white/25"}`} />
                    <span className="flex-1">{task}</span>
                    <span className="text-white/40">{i < 3 ? "Done" : "Friday"}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
