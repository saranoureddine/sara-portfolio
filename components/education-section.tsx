import { educationRecords, type EducationRecord } from "./education-data";
import { EducationReveal } from "./education-reveal";
import { EducationConnector } from "./education-connector";
import { HolographicGraduationCap } from "./holographic-graduation-cap";
import styles from "./education.module.css";

function BlueprintCard({ record, index }: { record: EducationRecord; index: number }) {
  return (
    <article className={styles.card}>
      <svg className={styles.fold} viewBox="0 0 36 36" aria-hidden="true">
        <path d="M.5 .5V35.5H35.5Z" />
      </svg>
      <span className={styles.year} aria-hidden="true">{record.period.slice(-4)}</span>
      <p className={styles.degree}>DEGREE / 0{index + 1}</p>
      <h3>{record.title}</h3>
      <p>{record.field}</p>
      <p className={styles.institution}>{record.institution}</p>
      <p className={styles.period}>{record.period}</p>
    </article>
  );
}

export function EducationSection() {
  return (
    <section id="education" className={styles.education} aria-labelledby="education-title">
      <EducationReveal>
        <div className={styles.layout}>
          <div className={styles.editorial}>
            <header className={styles.intro}>
              <p className="section-label font-mono text-accent">05 / EDUCATION</p>
              <h2 id="education-title">Academic foundations. <span className="block text-accent">Engineering mindset.</span></h2>
              <p className="text-muted">An academic journey complemented by international research experience.</p>
            </header>
            <div className={styles.capFrame}><HolographicGraduationCap /></div>
          </div>
          <EducationConnector />
          <div className={styles.record}>
            <p className={styles.recordHeader}>ACADEMIC RECORD / LEBANESE UNIVERSITY</p>
            <div className={styles.cards}>
              {educationRecords.map((record, index) => <BlueprintCard key={record.title} record={record} index={index} />)}
              <svg className={styles.step} viewBox="0 0 48 26" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M0 0V11H48V26" />
              </svg>
            </div>
            <aside className={styles.research}>
              <b>INTERNATIONAL RESEARCH</b>
              <p>Master&apos;s Research at <strong className="text-accent">EFREI</strong> — France.</p>
            </aside>
          </div>
        </div>
      </EducationReveal>
    </section>
  );
}
