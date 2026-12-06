"use client";

import { motion } from "motion/react";
import { ButtonLink } from "@/components/ui/Button";
import { ease } from "@/components/ui/Reveal";
import { StageLight } from "@/components/ui/StageLight";
import { site } from "@/config/site";
import { services } from "@/content/services";

/**
 * Hero: a full-height dark panel set inside the white page.
 * Services line at the top, the headline at the bottom left,
 * supporting text, actions and three quick facts at the bottom right.
 */
export function Hero() {
  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, delay, ease },
  });

  // Three quick facts, all taken from the site settings.
  const facts = [
    { value: String(site.founded), label: "Founded" },
    { value: site.address.locality, label: "Head office" },
    { value: String(services.length), label: "Services, one team" },
  ];

  return (
    <section className="p-2 sm:p-3">
      <div className="stage flex min-h-[calc(100svh-1rem)] flex-col justify-between px-6 pb-8 pt-32 sm:min-h-[calc(100svh-1.5rem)] sm:px-12 sm:pb-12 sm:pt-36">
        <StageLight />

        <motion.p {...enter(0.5)} className="max-w-xs text-white/65 sm:text-lg">
          Custom software, web and mobile apps, AI and cloud.
        </motion.p>

        <div className="mt-16 grid items-end gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-20">
          <motion.h1 {...enter(0.1)} className="display text-[13.5vw] sm:text-7xl lg:text-[5.6rem] xl:text-[6.75rem]">
            {site.tagline}
          </motion.h1>

          <motion.div {...enter(0.3)}>
            <p className="max-w-md text-lg leading-relaxed text-white/75">
              We design, build and run software for companies with something new to make, from the first sketch to
              live and growing.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="light" arrow>
                Get Started
              </ButtonLink>
              <ButtonLink href="/services" variant="ghost">
                Explore Our Services
              </ButtonLink>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-12 gap-y-5 border-t border-white/15 pt-6">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col-reverse">
                  <dt className="mt-1 text-sm text-white/55">{f.label}</dt>
                  <dd className="display text-2xl sm:text-3xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
