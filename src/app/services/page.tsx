import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { Engagements } from "@/components/sections/Engagements";
import { PageHeader } from "@/components/sections/PageHeader";
import { Process } from "@/components/sections/Process";
import { ServiceStack } from "@/components/sections/ServiceStack";
import { TechStack } from "@/components/sections/TechStack";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, web and mobile apps, UI/UX design, AI and machine learning, cloud, SaaS products and websites.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Services" title="Everything it takes to ship software.">
        Eight services, one team. Use us for a single piece of the puzzle or for the whole product, from the first
        workshop to long-term support.
      </PageHeader>
      <ServiceStack />
      <Engagements />
      <Process />
      <TechStack />
      <CallToAction />
    </>
  );
}
