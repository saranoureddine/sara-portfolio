import { Destination } from "./destination";
import { Icon } from "./icon";
import { ProjectImage } from "./project-image";
import { ProjectReveal } from "./project-reveal";
import { FEATURED_CASE_STUDIES_ENABLED, type ProjectRecord } from "./projects-data";

export function FeaturedProject({ project, index }: { project: ProjectRecord; index: number }) {
  const reversed = index % 2 === 1;
  const contextLabel = project.status ? "Status" : "Context";
  const contextValue = project.status ?? project.context;

  return (
    <ProjectReveal threshold={.12} className={reversed ? "featured-reveal is-reversed" : "featured-reveal"}>
      <article className="featured-project">
        <ProjectImage title={project.title} category={project.category} src={project.image} caption={project.imageCaption} />
        <div className="project-content">
          <div className="project-kicker font-mono"><span>0{index + 1}</span><span>{project.category}</span></div>
          <h3>{project.title}</h3>
          {(project.company || project.institution) && <p className="project-affiliation">{project.company ?? project.institution}</p>}
          <p className="project-description">{project.description}</p>
          {contextValue && <p className="project-context"><span className="font-mono">{contextLabel}</span>{contextValue}</p>}
          {project.contributions?.map((contribution) => <p className="project-context" key={contribution}><span className="font-mono">Scope</span>{contribution}</p>)}
          {project.technologies && <div className="project-technologies"><span className="font-mono">Stack</span><div>{project.technologies.map((technology) => <span className="project-tech" key={technology}>{technology}</span>)}</div></div>}
          {FEATURED_CASE_STUDIES_ENABLED && (
            <Destination className="project-action" unavailable={`${project.cta} will be available when the case study is published.`}>
              {project.cta} <Icon name="arrow" />
            </Destination>
          )}
        </div>
      </article>
    </ProjectReveal>
  );
}
