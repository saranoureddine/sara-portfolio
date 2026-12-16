"use client";

import { useState } from "react";
import { experiences, type ExperienceRecord } from "./experience-data";

function WindowDots() {
  return <span className="workspace-dots" aria-hidden><i /><i /><i /></span>;
}

function FolderIcon() {
  return <svg aria-hidden viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3"><path d="M1.5 4.5h4l1.2 1.3h7.8v6.7h-13z" /><path d="M1.5 4.5V3.2h4l1.2 1.3" /></svg>;
}

function FileIcon() {
  return <svg aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M4 1.5h5l3 3v10H4z" /><path d="M9 1.5v3h3" /></svg>;
}

function StatusIcon() {
  return <svg aria-hidden viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="8" cy="8" r="5.5" /><path d="m5.5 8 1.7 1.7 3.5-3.5" /></svg>;
}

function FileContent({ experience }: { experience: ExperienceRecord }) {
  return (
    <article id="experience-panel" className="experience-content" role="tabpanel" aria-labelledby={`experience-tab-${experience.id}`} aria-live="polite" aria-atomic="true">
      <div className="experience-meta">
        <span className="experience-category">{experience.category}</span>
        <span className="experience-path font-mono">/experience/{experience.file}</span>
      </div>
      <header className="experience-header">
        <h3>{experience.company}</h3>
        <p>{experience.role}</p>
        <div className="experience-details font-mono">
          <span>{experience.period}</span><span>{experience.location}</span>
        </div>
      </header>
      <p className="experience-description">{experience.description}</p>
      <div className="contributions">
        <h4>Key Contributions</h4>
        <ul>
          {experience.contributions.map((contribution) => (
            <li className="contribution" key={contribution.title}>
              <strong>{contribution.title}:</strong> {contribution.description}
            </li>
          ))}
        </ul>
      </div>
      <div className="technologies">
        <h4>{experience.technologyLabel ?? "Technologies"}</h4>
        <div className="technology-list">
          {experience.technologies.length > 0 ? experience.technologies.map((technology) => (
            <span className="technology" key={technology}>{technology}</span>
          )) : <span className="technology-empty">Not specified</span>}
        </div>
      </div>
    </article>
  );
}

export function ExperienceWorkspace() {
  const [selectedId, setSelectedId] = useState<ExperienceRecord["id"]>("brainkets");
  const selected = experiences.find((experience) => experience.id === selectedId) ?? experiences[0];

  return (
    <div className="workspace" aria-label="Professional experience workspace">
      <header className="workspace-header">
        <WindowDots />
        <span className="workspace-title font-mono">sara / professional-experience</span>
      </header>
      <div className="workspace-body">
        <aside className="workspace-explorer" aria-label="Experience file explorer">
          <p className="explorer-heading font-mono">EXPLORER</p>
          <details className="experience-folder" open>
            <summary><FolderIcon /> experience</summary>
            <div className="explorer-files" role="tablist" aria-label="Experience files">
              {experiences.map((experience) => (
                <button
                  className={selected.id === experience.id ? "explorer-file is-active" : "explorer-file"}
                  key={experience.id}
                  type="button"
                  role="tab"
                  aria-selected={selected.id === experience.id}
                  aria-controls="experience-panel"
                  id={`experience-tab-${experience.id}`}
                  tabIndex={selected.id === experience.id ? 0 : -1}
                  onClick={() => setSelectedId(experience.id)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                    event.preventDefault();
                    const index = experiences.findIndex((item) => item.id === experience.id);
                    const nextIndex = event.key === "ArrowRight"
                      ? (index + 1) % experiences.length
                      : (index - 1 + experiences.length) % experiences.length;
                    setSelectedId(experiences[nextIndex].id);
                    event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>("button")[nextIndex]?.focus();
                  }}
                >
                  <FileIcon /> {experience.file}
                </button>
              ))}
            </div>
          </details>
        </aside>
        <div className="workspace-main">
          <div className="workspace-tab font-mono" role="presentation"><FileIcon /> {selected.file}</div>
          <div className="workspace-editor">
            <FileContent key={selected.id} experience={selected} />
          </div>
        </div>
      </div>
      <footer className="workspace-status font-mono">
        <span className="status-branch"><StatusIcon /> main</span>
        <span className="status-message">experience.md</span>
        <span>UTF-8</span>
        <span>Markdown</span>
      </footer>
    </div>
  );
}
