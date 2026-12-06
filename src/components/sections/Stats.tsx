import clsx from "clsx";
import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/content/home";

/** Three key figures as panels: the first dark, the others soft grey. Numbers come from content/home.ts. */
export function Stats({ className }: { className?: string }) {
  return (
    <dl className={clsx("grid gap-4 sm:grid-cols-3", className)}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={clsx("flex min-h-56 flex-col-reverse justify-between rounded-[2rem] p-8", i === 0 ? "bg-fg text-white" : "bg-surface text-fg")}
        >
          <dt className={clsx("text-lg", i === 0 ? "text-white/65" : "text-muted")}>{s.label}</dt>
          <dd className="display text-7xl lg:text-8xl">
            <CountUp value={s.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
