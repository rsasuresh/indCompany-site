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
              <article className="group relative grid min-h-[30rem] gap-10 overflow-hidden rounded-[2.5rem] border border-line bg-surface p-8 shadow-[0_-30px_70px_-40px_rgb(10_16_36/0.35)] sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
                <span
                  aria-hidden="true"
                  className="absolute -right-32 -top-32 size-[28rem] rounded-full blur-[110px]"
                  style={{ background: `hsl(${225 + i * 8} 90% 65% / 0.28)` }}
                />
                <s.icon
                  aria-hidden="true"
                  strokeWidth={0.5}
                  className="absolute -bottom-16 -right-12 size-[22rem] text-fg/[0.045]"
                />

                <div className="relative flex flex-col">
                  <span className="grid size-16 place-items-center rounded-2xl bg-linear-to-br from-electric to-violet text-white shadow-[0_14px_40px_-8px_rgb(68_112_255/0.9)]">
                    <s.icon size={30} strokeWidth={1.4} aria-hidden="true" />
                  </span>
                  <h2 className="display mt-10 max-w-xl text-5xl text-fg sm:text-7xl">{s.title}</h2>
                  <p className="mt-6 max-w-xl text-xl leading-relaxed text-fg/90">{s.summary}</p>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{s.detail}</p>
                </div>

                <ul className="relative self-end space-y-4 lg:pb-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="glass flex items-center gap-4 rounded-2xl px-5 py-4 text-lg text-fg">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-electric/12 text-electric">
                        <Check size={16} aria-hidden="true" />
                      </span>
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
