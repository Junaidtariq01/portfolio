import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Services from "@/sections/Services";
import Skills from "@/sections/Skills";
import Portfolio from "@/sections/Portfolio";
import Education from "@/sections/Education";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { ScrollProgressBar } from "@/components/ui/MotionPrimitives";

export default function Page() {
  return (
    <main className="relative w-full">
      <ScrollProgressBar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Portfolio />
      <Education />
      <Contact />
      <Footer />
      <ScrollToTop />
    </main>
  );
}
