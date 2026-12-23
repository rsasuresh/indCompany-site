import { CallToAction } from "@/components/sections/CallToAction";
import { Faq } from "@/components/sections/Faq";
import { ForYou } from "@/components/sections/ForYou";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { Statement } from "@/components/sections/Statement";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <ServicesGrid />
      <ForYou />
      <Portfolio />
      <Process />
      <Testimonials />
      <Faq />
      <CallToAction />
    </>
  );
}
