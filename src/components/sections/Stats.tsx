import clsx from "clsx";
import { CountUp } from "@/components/ui/CountUp";
import { stats } from "@/content/home";

/** The key figures, huge, divided by ink rules. Numbers come from content/home.ts. */
export function Stats({ className }: { className?: string }) {
  return (
    <dl className={clsx("grid border-y-[1.5px] border-fg sm:grid-cols-3", className)}>
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={clsx(
            "flex flex-col-reverse gap-3 py-8 sm:px-8 sm:py-10",
            i > 0 && "border-fg max-sm:border-t sm:border-l-[1.5px]",
            i === 0 && "sm:pl-0",
          )}
        >
          <dt className="label-mono text-muted">{s.label}</dt>
          <dd className="display text-7xl text-fg lg:text-[6.5rem]">
            <CountUp value={s.value} />
            {i === 0 && <span className="text-electric">.</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
