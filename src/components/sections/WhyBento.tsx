import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reasons } from "@/content/home";

const tech = ["React", "Next.js", "TypeScript", "Node.js", "Python", "Flutter", "PostgreSQL", "AWS", "Kubernetes", "PyTorch"];

/** One small animated illustration per reason, in the same order as `reasons` in content/home.ts. */
const visuals = [
  // Innovative Technology: drifting rows of the tools we use
  <div key="tech" className="absolute inset-x-0 bottom-8 space-y-3 [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
    {[0, 1].map((row) => (
      <ul key={row} className={`flex w-max gap-3 ${row ? "animate-marquee-reverse" : "animate-marquee"}`}>
        {[...tech, ...tech].map((t, i) => (
          <li key={i} className="glass rounded-full px-5 py-2.5 text-snow/90">
            {t}
          </li>
        ))}
      </ul>
    ))}
  </div>,
  // Experienced Development Team: overlapping avatars
  <div key="team" className="absolute bottom-9 left-9 flex">
    {["from-electric to-violet", "from-violet to-fuchsia-400", "from-sky-400 to-electric", "from-indigo-400 to-violet"].map((g, i) => (
      <span key={i} className={`-ml-3 size-14 rounded-full bg-linear-to-br ring-4 ring-navy first:ml-0 ${g}`} />
    ))}
    <span className="-ml-3 grid size-14 place-items-center rounded-full bg-white/10 text-sm text-snow ring-4 ring-navy backdrop-blur">+8</span>
  </div>,
  // Scalable Solutions: bars that keep growing
  <div key="scale" className="absolute inset-x-9 bottom-9 flex h-24 items-end gap-2">
    {[30, 42, 38, 55, 64, 60, 78, 100].map((h, i) => (
      <span
        key={i}
        className="animate-grow flex-1 origin-bottom rounded-t-md bg-linear-to-t from-electric/30 to-violet"
        style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
      />
    ))}
  </div>,
  // Client-Focused Approach: a short conversation
  <div key="client" className="absolute inset-x-9 bottom-9 space-y-2.5 text-sm">
    <p className="glass w-fit rounded-2xl rounded-bl-sm px-4 py-2.5 text-snow/90">Can we see it Friday?</p>
    <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-linear-to-r from-electric to-violet px-4 py-2.5 text-white">Demo link is in your inbox.</p>
  </div>,
  // On-Time Delivery: a ring that completes
  <div key="time" className="absolute bottom-7 right-8">
    <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
      <defs>
        <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#4470ff" />
          <stop offset="1" stopColor="#8f63ff" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="50" fill="none" stroke="rgb(255 255 255 / .1)" strokeWidth="8" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="url(#ring-g)" strokeWidth="8" strokeLinecap="round" pathLength="100" strokeDasharray="92 100" />
    </svg>
    <span className="display absolute inset-0 grid place-items-center text-2xl text-snow">On time</span>
  </div>,
  // Reliable Support: a heartbeat that never stops
  <svg key="support" viewBox="0 0 1200 120" preserveAspectRatio="none" className="absolute inset-x-0 bottom-6 h-24 w-full">
    <path
      d="M0 60h180l20-34 24 70 22-92 22 80 16-24h170l20-34 24 70 22-92 22 80 16-24h170l20-34 24 70 22-92 22 80 16-24h190l20-34 24 70 22-92 22 80 16-24h80"
      fill="none"
      stroke="url(#ring-g)"
      strokeWidth="2.5"
      strokeLinejoin="round"
      strokeDasharray="760 240"
      className="animate-pulse-line"
    />
  </svg>,
];

const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-6"];

export function WhyBento() {
  return (
    <section id="why-us" className="py-28 sm:py-36">
      <Container>
        <SectionHeading title="Why choose us">
          Plenty of teams can write code. These are the things clients say they notice when they work with ours.
        </SectionHeading>

        <ul className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {reasons.map((r, i) => (
            <li key={r.title} className={spans[i]}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group relative h-full min-h-[27rem] overflow-hidden rounded-[2.25rem] border border-line bg-navy p-9 transition-colors duration-500 hover:border-white/25">
                  <span
                    aria-hidden="true"
                    className="absolute -left-20 -top-20 size-60 rounded-full bg-electric/20 blur-[70px] transition duration-700 group-hover:bg-violet/40"
                  />
                  <r.icon size={30} strokeWidth={1.4} className="relative text-snow" aria-hidden="true" />
                  <h3 className="display relative mt-6 text-4xl text-snow">{r.title}</h3>
                  <p className={`relative mt-3 leading-relaxed text-mist ${i === 0 || i === 5 ? "max-w-md" : "max-w-xs"}`}>{r.body}</p>
                  <div aria-hidden="true">{visuals[i]}</div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
