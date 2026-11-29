import { stats } from "@/content/home";

/**
 * Abstract panel used where a team or office photo would go.
 * To use a photo, replace the artwork div with:
 *   <Image src="/about.jpg" alt="..." fill className="object-cover" />
 */
export function AboutVisual() {
  return (
    <div className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-panel sm:aspect-[5/5]">
        <div aria-hidden="true" className="absolute inset-0">
          <div className="absolute -left-20 -top-24 size-96 rounded-full bg-electric/50 blur-[90px]" />
          <div className="absolute -bottom-28 -right-16 size-96 rounded-full bg-violet/50 blur-[90px]" />
          <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 9 }).map((_, i) => (
              <circle key={i} cx="200" cy="430" r={60 + i * 42} fill="none" stroke="white" strokeOpacity={0.22 - i * 0.018} />
            ))}
          </svg>
        </div>
        <dl className="glass absolute inset-x-4 bottom-4 grid grid-cols-3 divide-x divide-line rounded-2xl p-1 sm:inset-x-6 sm:bottom-6">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse px-3 py-4 text-center sm:px-4">
              <dt className="mt-1 text-xs text-mist sm:text-sm">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-snow sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
