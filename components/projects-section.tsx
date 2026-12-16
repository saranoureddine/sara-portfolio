import { FeaturedProject } from "./featured-project";
import { ProfessionalContributions } from "./professional-contributions";
import { ProjectReveal } from "./project-reveal";
import { featuredProjects, professionalContributions } from "./projects-data";

export function ProjectsSection() {
  return (
    <section id="projects" className="projects">
      <ProjectReveal threshold={.12} className="projects-intro">
        <div className="shell">
          <p className="projects-label section-label font-mono text-accent">03 / SELECTED PROJECTS</p>
          <h2 className="projects-heading"><span>From ideas to</span> <span className="text-accent">real systems.</span></h2>
          <p className="projects-subtitle text-muted">A selection of my work across software engineering, applied AI, and enterprise systems.</p>
        </div>
      </ProjectReveal>
      <div className="featured-projects shell">
        {featuredProjects.map((project, index) => <FeaturedProject key={project.id} project={project} index={index} />)}
      </div>
      <ProfessionalContributions contributions={professionalContributions} />
    </section>
  );
}
