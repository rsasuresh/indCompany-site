import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { PortfolioGrid } from "@/components/sections/PortfolioGrid";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Selected web apps, mobile apps, AI projects and SaaS products we have designed and built.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Work we are proud to put our name on.">
        Web apps, mobile apps, AI projects and SaaS products. Filter by the kind of work you have in mind.
      </PageHeader>
      <section className="section-b">
        <Container>
          <PortfolioGrid />
        </Container>
      </section>
      <CallToAction />
    </>
  );
}
