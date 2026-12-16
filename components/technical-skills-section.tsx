import type { CSSProperties } from "react";
import { ProjectReveal as ScrollReveal } from "./project-reveal";
import { LayerIcon, TechnologyIcon } from "./skill-icons";
import { groups, layers, type Layer, type SkillGroup, type Technology } from "./skills-data";
import styles from "./skills.module.css";

function TechnologyBadge({ name }: { name: Technology }) {
  return <li><TechnologyIcon name={name} />{name}</li>;
}

function LanguageGroup({ group }: { group: SkillGroup }) {
  return (
    <div className={styles[group.id]}>
      <h3 className="section-label font-mono uppercase text-muted">{group.label}</h3>
      <ul>
        {group.items.map(name => <TechnologyBadge key={name} name={name} />)}
      </ul>
    </div>
  );
}

function EngineeringLayer({ layer, index }: { layer: Layer; index: number }) {
  return (
    <li className={styles[layer.accent]} style={{ "--index": index } as CSSProperties}>
      <div className={styles.slab}>
        <div className={styles.face}>
          <LayerIcon name={layer.icon} />
          <div>
            <p className="font-mono uppercase">{layer.category}</p>
            <h3>{layer.title}</h3>
          </div>
          <span className="font-mono" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <ul>
            {layer.technologies.map(name => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </div>
    </li>
  );
}

function EngineeringStack() {
  return (
    <ScrollReveal className={styles.stack}>
      <ol aria-label="Software engineering layers">
        {layers.map((layer, index) => <EngineeringLayer key={layer.title} layer={layer} index={index} />)}
      </ol>
    </ScrollReveal>
  );
}

export function TechnicalSkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className={styles.skills}>
      <div className={`shell ${styles.layout}`}>
        <ScrollReveal className={styles.intro}>
          <header>
            <p className="section-label font-mono text-accent">04 / TECHNICAL SKILLS</p>
            <h2 id="skills-title">Across the <span className="block text-accent">entire stack.</span></h2>
          </header>
          <p className="text-muted">
            Building software across application layers, from user interfaces to backend systems,
            data management, and intelligent applications.
          </p>
          {groups.map(group => <LanguageGroup key={group.id} group={group} />)}
        </ScrollReveal>
        <EngineeringStack />
      </div>
    </section>
  );
}
