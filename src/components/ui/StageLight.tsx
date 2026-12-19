/**
 * The light behind a dark section: a faint grid, a beam of violet light from the top
 * and slow drifting colour. Purely decorative. `rings` picks where the light gathers.
 */
export function StageLight({ rings = "right" }: { rings?: "right" | "center" }) {
  const center = rings === "center";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      {/* beam of light from the top edge */}
      <div
        className={`animate-beam absolute left-1/2 h-[34rem] w-[60rem] max-w-[140%] rounded-[50%] bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-violet)_55%,transparent),transparent)] blur-2xl ${center ? "-bottom-[22rem]" : "-top-[22rem]"}`}
      />
      <div
        className={`absolute left-1/2 h-px w-[min(56rem,90%)] -translate-x-1/2 bg-linear-to-r from-transparent via-electric to-transparent ${center ? "bottom-0" : "top-0"}`}
      />
      <div className="animate-drift absolute -right-[15%] top-[10%] size-[40vmax] rounded-full bg-glow/20 blur-[140px]" />
      <div className="animate-drift absolute -left-[20%] bottom-[-20%] size-[36vmax] rounded-full bg-cyan/10 blur-[140px] [animation-delay:-12s]" />
      {/* fade the light out into the page below */}
      {!center && <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-page to-transparent" />}
    </div>
  );
}
