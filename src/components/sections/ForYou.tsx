"use client";

import { ArrowClockwise, ArrowUpRight, LockSimple, Sparkle } from "@phosphor-icons/react";
import clsx from "clsx";
import { AnimatePresence, motion, useInView } from "motion/react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ease, Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { usePointerGlow } from "@/components/ui/usePointerGlow";
import { services, type Service } from "@/content/services";
import { hasSignals, roles, rulesPersonalization, type NextStep, type Personalization } from "@/lib/personalize";
import { resetSignals, setRole, useSignals } from "@/lib/signals-store";

const steps: Record<NextStep, { href: string; label: string }> = {
  contact: { href: "/contact", label: "Talk to us about it" },
  portfolio: { href: "/portfolio", label: "See similar work" },
  services: { href: "/services", label: "Explore services" },
  careers: { href: "/careers", label: "See open roles" },
};

/**
 * "Made for you": a glass bento that adapts to the visitor. Recommendations are computed
 * in the browser straight away; once the section scrolls into view, Claude rewrites the
 * headline and picks (via /api/personalize). If that is unavailable, the local version stays.
 */
export function ForYou() {
  const signals = useSignals();
  const local = useMemo(() => rulesPersonalization(signals), [signals]);
  const [ai, setAi] = useState<{ key: string; data: Personalization } | null>(null);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  // Pages visited don't change the request: only choices and service interest do.
  const key = JSON.stringify({ r: signals.role, i: Object.entries(signals.interests).sort() });

  useEffect(() => {
    if (!inView || !hasSignals(signals)) return;
    const cacheKey = `cv:p:${key}`;
    try {
      const cached = sessionStorage.getItem(cacheKey);
      if (cached) return setAi({ key, data: JSON.parse(cached) });
    } catch {}

    const ctrl = new AbortController();
    // Wait for the visitor to settle on a choice before asking.
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/personalize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(signals),
          signal: ctrl.signal,
        });
        if (!res.ok) return;
        const data = (await res.json()) as Personalization;
        setAi({ key, data });
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(data));
        } catch {}
      } catch {
        // Network error or aborted: keep the local version.
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 650);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
      setLoading(false);
    };
    // `key` captures everything in `signals` that matters here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, key]);

  const view = ai?.key === key ? ai.data : local;
  const picks = view.services.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean);
  const step = steps[view.nextStep];

  return (
    <section ref={ref} id="for-you" aria-labelledby="for-you-title" className="section-y">
      <Container>
        <SectionHeading
          eyebrow="Made for you"
          title={
            <span id="for-you-title">
              A page that <span className="accent-word">adapts to you</span>
            </span>
          }
        >
          Tell us a little about yourself, or just explore. Our AI shortlists the services most relevant to you.
        </SectionHeading>

        <div className="mt-14 grid gap-4 lg:mt-16 lg:grid-cols-12">
          {/* Personalized message and role picker */}
          <Reveal className="lg:col-span-7">
            <div className="glass-panel ring-gradient relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-violet/20 blur-[70px]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-10 size-64 rounded-full bg-electric/15 blur-[70px]" />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <span
                  className={clsx(
                    "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition-colors duration-500",
                    view.source === "ai" ? "bg-fg text-white" : "bg-soft text-fg/75",
                  )}
                >
                  <Sparkle size={15} weight="fill" aria-hidden="true" className={clsx(loading && "animate-spin-slow")} />
                  {loading ? "Tailoring for you…" : view.source === "ai" ? "Written by AI for you" : "Tailored for you"}
                </span>
                {hasSignals(signals) && (
                  <button
                    type="button"
                    onClick={() => {
                      resetSignals();
                      setAi(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm text-muted transition-colors hover:bg-raised hover:text-fg"
                  >
                    <ArrowClockwise size={14} weight="bold" aria-hidden="true" />
                    Start over
                  </button>
                )}
              </div>

              <div aria-live="polite" className="relative mt-8 min-h-[9.5rem] sm:min-h-[11rem]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={view.headline}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                    transition={{ duration: 0.55, ease }}
                  >
                    <h3 className="display max-w-xl text-3xl text-fg sm:text-[2.5rem]">{view.headline}</h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-fg/70">{view.message}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <fieldset className="relative mt-8">
                <legend className="label-mono text-muted">What brings you here?</legend>
                <div className="mt-4 flex flex-wrap gap-2">
                  {roles.map((r) => {
                    const on = signals.role === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setRole(on ? null : r.id)}
                        className={clsx(
                          "rounded-full border px-4 py-2 text-[0.95rem] font-medium transition duration-300 ease-out-soft active:scale-[0.97]",
                          on ? "border-fg bg-fg text-white shadow-lift" : "border-line bg-white/60 text-fg/80 hover:border-fg/25 hover:bg-white hover:text-fg",
                        )}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="relative mt-auto flex flex-col gap-5 pt-10 sm:flex-row sm:items-center sm:justify-between">
                <ButtonLink href={step.href} arrow>
                  {step.label}
                </ButtonLink>
                <p className="flex items-center gap-2 text-sm text-muted">
                  <LockSimple size={14} weight="bold" aria-hidden="true" className="shrink-0" />
                  Based only on choices made here. Stored in your browser.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Recommendations */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col gap-4">
              <p className="sr-only">Recommended services</p>
              <ol className="flex flex-1 flex-col gap-4">
                {picks.map((s, i) => (
                  <motion.li key={s.slug} layout transition={{ duration: 0.6, ease }} className="flex-1">
                    <Recommendation service={s} rank={i} />
                  </motion.li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Recommendation({ service, rank }: { service: Service; rank: number }) {
  const glow = usePointerGlow<HTMLAnchorElement>({ tilt: 5 });
  return (
    <Link
      href={`/services#${service.slug}`}
      {...glow}
      className="spotlight glass-panel group flex h-full items-start gap-5 rounded-[1.75rem] p-6 sm:p-7"
    >
      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-fg shadow-soft transition-transform duration-500 ease-out-soft group-hover:-rotate-6 group-hover:scale-105">
        <service.icon size={24} weight="duotone" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="font-mono text-xs text-fg/45">{String(rank + 1).padStart(2, "0")}</span>
          {rank === 0 && (
            <span className="rounded-full bg-gradient-to-r from-electric to-violet px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wide text-on-accent">
              Best match
            </span>
          )}
        </span>
        <span className="mt-1.5 block text-lg font-semibold tracking-tight text-fg">{service.title}</span>
        <span className="mt-1 block text-[0.95rem] leading-relaxed text-muted">{service.summary}</span>
      </span>
      <ArrowUpRight
        size={18}
        weight="bold"
        aria-hidden="true"
        className="mt-1 shrink-0 text-fg/40 transition duration-500 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
      />
    </Link>
  );
}
