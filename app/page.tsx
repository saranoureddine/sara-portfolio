import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { ProjectsSection } from "@/components/projects-section";
import { TechnicalSkillsSection } from "@/components/technical-skills-section";
import { EducationSection } from "@/components/education-section";
import { ContactSection, PortfolioFooter } from "@/components/contact-section";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Navbar />
      <main id="main" className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Experience />
        <ProjectsSection />
        <TechnicalSkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <PortfolioFooter />
    </>
  );
}
