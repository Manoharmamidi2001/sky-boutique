import Classes from "@/components/sections/Classes";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import FinalCTA from "@/components/sections/FinalCTA";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Membership from "@/components/sections/Membership";
import Schedule from "@/components/sections/Schedule";
import StudioIntro from "@/components/sections/StudioIntro";
import Testimonials from "@/components/sections/Testimonials";
import Trainers from "@/components/sections/Trainers";

export default function Home() {
  return (
    <>
      <Hero />
      <StudioIntro />
      <Classes />
      <Experience />
      <Trainers />
      <Schedule />
      <Membership />
      <Gallery />
      <Testimonials />
      <FinalCTA />
      <Contact />
    </>
  );
}
