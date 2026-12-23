import { Check } from "@phosphor-icons/react/ssr";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/content/services";

const tints = ["bg-tint-blue", "bg-tint-violet", "bg-tint-mint", "bg-tint-peach", "bg-tint-pink", "bg-soft"];

/** Every service in full on its own pastel card; on wide screens each card pins and the next slides over it. */
export function ServiceStack() {
  return (
    <section className="section-b">
      <Container>
        <ul className="space-y-6 lg:space-y-8">
          {services.map((s, i) => (
            <li key={s.slug} id={s.slug} className="scroll-mt-28 lg:sticky" style={{ top: `calc(6.5rem + ${i * 0.75}rem)` }}>
              <Reveal>
                <article className={`grid gap-10 rounded-[2.5rem] border border-white p-8 shadow-[0_-12px_40px_-20px_rgb(16_24_40/0.18)] sm:p-12 lg:min-h-[30rem] lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:p-14 ${tints[i % tints.length]}`}>
                  <div>
                    <div className="flex items-center gap-4">
                      <span className="grid size-14 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                        <s.icon size={28} weight="duotone" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-sm text-muted">
                        {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                      </span>
                    </div>
                    <h2 className="display mt-10 text-3xl text-fg sm:text-5xl">{s.title}</h2>
                    <p className="mt-5 text-lg leading-relaxed text-fg/80">{s.summary}</p>
                    <p className="mt-4 leading-relaxed text-fg/65">{s.detail}</p>
                  </div>

                  <div className="self-end rounded-[1.75rem] bg-white p-6 shadow-soft sm:p-8">
                    <h3 className="text-sm font-semibold text-fg">What you get</h3>
                    <ul className="mt-5 space-y-3.5">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-3 text-fg/85">
                          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-electric/10 text-electric">
                            <Check size={12} weight="bold" aria-hidden="true" />
                          </span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
