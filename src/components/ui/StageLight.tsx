/** The slow coloured light and fine rings behind the content of a dark panel. Purely decorative. */
export function StageLight({ rings = "right" }: { rings?: "right" | "center" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="animate-drift absolute -right-[10%] -top-[30%] size-[70vmax] rounded-full bg-glow/45 blur-[140px]" />
      <div className="animate-drift absolute -bottom-[45%] right-[15%] size-[55vmax] rounded-full bg-violet/40 blur-[150px] [animation-delay:-14s]" />
      <div className="animate-drift absolute -left-[20%] top-[10%] size-[40vmax] rounded-full bg-sky-400/15 blur-[140px] [animation-delay:-7s]" />
      <svg className="absolute inset-0 h-full w-full opacity-60" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 7 }).map((_, i) => (
          <circle
            key={i}
            cx={rings === "right" ? 980 : 600}
            cy={rings === "right" ? 120 : 900}
            r={150 + i * 110}
            fill="none"
            stroke="white"
            strokeOpacity={0.16 - i * 0.02}
          />
        ))}
      </svg>
      {/* keeps text at the bottom-left readable over the light */}
      <div className="absolute inset-0 bg-[linear-gradient(to_top_right,var(--color-stage)_18%,transparent_70%)]" />
    </div>
  );
}
