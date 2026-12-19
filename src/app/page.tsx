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
import { getPortfolioProjects } from "@/lib/portfolio-projects";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function Page() {
  const projects = await getPortfolioProjects();
  const content = await getSiteContent();

  return (
    <main className="relative w-full">
      <ScrollProgressBar />
      <Hero content={content.hero as unknown as Parameters<typeof Hero>[0]["content"]} />
      <About content={content.about as unknown as Parameters<typeof About>[0]["content"]} />
      <Services content={content.services as unknown as Parameters<typeof Services>[0]["content"]} />
      <Skills content={content.skills as unknown as Parameters<typeof Skills>[0]["content"]} />
      <Portfolio projects={projects} />
      <Education content={content.education as unknown as Parameters<typeof Education>[0]["content"]} />
      <Contact content={content.contact as unknown as Parameters<typeof Contact>[0]["content"]} />
      <Footer content={content.footer as unknown as Parameters<typeof Footer>[0]["content"]} />
      <ScrollToTop />
    </main>
  );
}
