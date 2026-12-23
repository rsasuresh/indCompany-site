import clsx from "clsx";
import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/content/home";

/** The key figures in a row, divided by hairlines. Numbers come from content/home.ts. */
export function Stats({ className }: { className?: string }) {
  return (
    <dl className={clsx("grid gap-4 sm:grid-cols-3", className)}>
      {stats.map((s) => (
        <div key={s.label} className="flex flex-col-reverse gap-3 rounded-[2rem] bg-soft p-8 sm:p-10">
          <dt className="text-muted">{s.label}</dt>
          <dd className="display text-5xl text-fg lg:text-6xl">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
