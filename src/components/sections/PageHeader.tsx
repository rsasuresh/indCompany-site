import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

/** Shared top-of-page header for inner pages. */
export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-18">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="grid-fade absolute inset-0" />
        <div className="absolute -top-48 left-1/4 size-[520px] rounded-full bg-electric/20 blur-[130px]" />
        <div className="absolute -top-40 right-0 size-[420px] rounded-full bg-violet/20 blur-[130px]" />
      </div>
      <Container className="relative pb-16 pt-20 sm:pb-20 sm:pt-28">
        <h1 className="text-gradient max-w-4xl pb-2 text-5xl font-semibold leading-none sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist sm:text-xl">{children}</p>
      </Container>
    </section>
  );
}
