import { CallToAction } from "@/components/sections/CallToAction";
import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { ServicesRail } from "@/components/sections/ServicesRail";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyBento } from "@/components/sections/WhyBento";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustedBy />
      <Manifesto />
      <ServicesRail />
      <WhyBento />
      <Portfolio />
      <Process />
      <Testimonials />
      <CallToAction />
    </>
  );
}
