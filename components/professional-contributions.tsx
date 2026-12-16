import { ProjectImage } from "./project-image";
import { ProjectReveal } from "./project-reveal";
import type { ContributionRecord } from "./projects-data";

export function ContributionCard({ contribution }: { contribution: ContributionRecord }) {
  return (
    <ProjectReveal threshold={.12} className="contribution-reveal">
      <article className="contribution-card">
        <ProjectImage title={contribution.title} category={contribution.category} src={contribution.image} />
        {contribution.imageCaption && <p className="contribution-image-caption font-mono">{contribution.imageCaption}</p>}
        <div className="contribution-card-content">
          <p className="contribution-company font-mono">{contribution.company}</p>
          <h3>{contribution.title}</h3>
          <p className="contribution-category">{contribution.category}</p>
          <p className="contribution-description">{contribution.description}</p>
          <h4>Key Contributions</h4>
          <ul className="contribution-list">
            {contribution.contributions.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h4>Technologies</h4>
          <div className="contribution-tech-list">
            {contribution.technologies?.map((technology) => <span className="project-tech" key={technology}>{technology}</span>)}
          </div>
        </div>
      </article>
    </ProjectReveal>
  );
}

export function ProfessionalContributions({ contributions }: { contributions: readonly ContributionRecord[] }) {
  return (
    <div className="contributions-section shell">
      <div className="contributions-heading">
        <p className="section-label font-mono text-accent">PROFESSIONAL CONTRIBUTIONS</p>
        <h2>Engineering for <span className="text-accent">real businesses.</span></h2>
        <p>Selected contributions to enterprise applications and commercial software systems.</p>
      </div>
      <div className="contribution-grid">
        {contributions.map((contribution) => <ContributionCard contribution={contribution} key={contribution.id} />)}
      </div>
    </div>
  );
}
