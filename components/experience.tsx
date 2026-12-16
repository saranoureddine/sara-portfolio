import { ExperienceReveal } from "./experience-reveal";
import { ExperienceWorkspace } from "./experience-workspace";

export function Experience() {
  return (
    <section id="experience" className="experience">
      <ExperienceReveal>
        <div className="shell">
          <p className="experience-label section-label font-mono text-accent">02 / EXPERIENCE</p>
          <h2 className="experience-heading"><span>My professional</span> <span className="text-accent">workspace.</span></h2>
          <p className="experience-subtitle text-muted">Explore my experience across software engineering, research, and education.</p>
          <ExperienceWorkspace />
        </div>
      </ExperienceReveal>
    </section>
  );
}
