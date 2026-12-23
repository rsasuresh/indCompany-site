import { CalendarCheck, ChartLineUp, GlobeHemisphereEast, Key, Rocket, UsersThree } from "@phosphor-icons/react/ssr";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/config/site";
import { stats } from "@/content/home";

/** One icon and tint per figure in content/home.ts, in the same order. */
const statLook = [
  { icon: Rocket, tint: "bg-tint-blue" },
  { icon: UsersThree, tint: "bg-tint-peach" },
  { icon: GlobeHemisphereEast, tint: "bg-tint-mint" },
];

const pillars = [
  {
    icon: UsersThree,
    title: "Small senior teams",
    body: "Designers and engineers in the same conversation from day one.",
  },
  {
    icon: CalendarCheck,
    title: "Working software weekly",
    body: "Short cycles, a demo every week, and no surprises on scope.",
  },
  {
    icon: Key,
    title: "Code you own",
    body: "Code your own team can pick up and run at any time.",
  },
];

/**
 * Who we are, as a bento of cards: the story on a large lavender card,
 * the key figures beside it, and three working principles underneath.
 */
export function Statement() {
  return (
    <section className="section-y">
      <Container>
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Story */}
          <Reveal className="lg:col-span-7">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[2rem] bg-tint-violet p-8 sm:p-12">
              <ChartLineUp
                aria-hidden="true"
                weight="thin"
                className="pointer-events-none absolute -bottom-12 -right-12 size-56 text-violet/[0.08]"
              />
              <Eyebrow className="!bg-white">Who we are</Eyebrow>
              <h2 className="display mt-8 max-w-xl text-4xl text-fg sm:text-5xl">
                A small senior team that <span className="accent-word">ships every week</span>
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-fg/70">
                We started after years of building products inside other companies, and set up a studio that works
                differently: fewer handovers, clearer plans, and software people actually want to maintain.
              </p>
              <div className="relative mt-auto flex flex-wrap items-center gap-3 pt-10">
                <ButtonLink href="/about" arrow>
                  More about us
                </ButtonLink>
                <span className="rounded-full bg-white/80 px-4 py-2 text-sm text-fg/75">
                  {site.address.locality}, {site.address.country} · since {site.founded}
                </span>
              </div>
            </div>
          </Reveal>

          {/* Figures */}
          <dl className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {stats.map((s, i) => {
              const look = statLook[i % statLook.length];
              return (
                <Reveal key={s.label} delay={0.06 * (i + 1)} className="h-full">
                  <div className={`flex h-full items-center justify-between gap-6 rounded-[2rem] p-7 sm:flex-col sm:items-start lg:flex-row lg:items-center ${look.tint}`}>
                    <div className="flex flex-col-reverse">
                      <dt className="mt-1 text-fg/65">{s.label}</dt>
                      <dd className="display text-5xl text-fg">
                        <CountUp value={s.value} />
                      </dd>
                    </div>
                    <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-fg shadow-soft">
                      <look.icon size={28} weight="duotone" aria-hidden="true" />
                    </span>
                  </div>
                </Reveal>
              );
            })}
          </dl>

          {/* Principles */}
          <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-12">
            {pillars.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={0.06 * i} className="h-full">
                  <div className="flex h-full items-start gap-5 rounded-[2rem] border border-line bg-white p-7 shadow-soft">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-soft text-fg">
                      <p.icon size={24} weight="duotone" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-fg">{p.title}</h3>
                      <p className="mt-1.5 leading-relaxed text-muted">{p.body}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
