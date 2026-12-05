import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { services } from "@/content/services";

/** Each service is a full card that pins near the top; the next one slides up over it. */
export function ServiceStack() {
  return (
    <section className="section-b">
      <Container>
        <ul>
          {services.map((s, i) => (
            <li
              key={s.slug}
              id={s.slug}
              className="mb-8 scroll-mt-28 lg:sticky"
              style={{ top: `calc(6.5rem + ${i * 0.6}rem)` }}
            >
              <article className="group relative grid min-h-[28rem] gap-10 overflow-hidden rounded-[2rem] border border-line bg-white p-8 shadow-[0_-24px_60px_-40px_rgb(16_18_30/0.25)] sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-14">
                <s.icon
                  aria-hidden="true"
                  strokeWidth={0.5}
                  className="absolute -bottom-16 -right-12 size-[22rem] text-fg/[0.035]"
                />

                <div className="relative flex flex-col">
                  <span className="grid size-12 place-items-center rounded-xl bg-electric text-white">
                    <s.icon size={22} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h2 className="display mt-10 max-w-xl text-3xl text-fg sm:text-5xl">{s.title}</h2>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg/85">{s.summary}</p>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{s.detail}</p>
                </div>

                <ul className="relative self-end space-y-2.5 lg:pb-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-3 rounded-xl bg-surface px-4 py-3.5 text-fg">
                      <Check size={16} className="shrink-0 text-electric" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
