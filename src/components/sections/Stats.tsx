import clsx from "clsx";
import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/content/home";

/**
 * The key figures, in big gradient numbers. Numbers come from content/home.ts.
 * `stacked` lays them out one above the other, for use inside a tall bento panel.
 */
export function Stats({ className, stacked = false }: { className?: string; stacked?: boolean }) {
  return (
    <dl className={clsx("grid", stacked ? "gap-0" : "card gap-0 overflow-hidden rounded-[2rem] sm:grid-cols-3", className)}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={clsx(
            "flex flex-col-reverse justify-between gap-6",
            stacked ? "border-t border-line py-7 first:border-t-0 first:pt-0 last:pb-0" : "min-h-52 p-8 sm:p-10",
            !stacked && i > 0 && "border-line max-sm:border-t sm:border-l",
          )}
        >
          <dt className="text-muted">{s.label}</dt>
          <dd className="display accent-word w-fit pb-1 text-7xl lg:text-8xl">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
