import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import { showTestimonials } from "@/data/testimonials";
import {
  About,
  Expertise,
  Projects,
  Skills,
  Tools,
  Contact,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Expertise />
        <Projects />
        <Skills />
        <Tools />
        {showTestimonials && <Testimonials />}
        <Faq />
        <Contact />
      </main>
    </>
  );
}
