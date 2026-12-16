import { AboutReveal } from "./about-reveal";

const workflow = [
  ["Understand", "Analyze requirements and identify the real problem."],
  ["Design", "Choose the right architecture and technologies."],
  ["Build", "Develop reliable, clean, and maintainable solutions."],
  ["Improve", "Test, learn, refine, and continuously evolve."],
] as const;

export function About() {
  return (
    <AboutReveal>
      <div className="about-grid shell">
        <div className="about-copy">
          <p className="section-label about-label font-mono text-accent">01 / ABOUT ME</p>
          <h2 className="about-heading">
            <span>Driven by curiosity.</span>
            <span className="text-accent">Built on engineering.</span>
          </h2>
          <div className="about-description text-muted">
            <p className="about-paragraph about-paragraph-one">I&apos;m Sara Nour Eddine, a Software Engineer with experience in enterprise applications, backend development, and applied artificial intelligence.</p>
            <p className="about-paragraph about-paragraph-two">My background combines industry experience with academic research and a passion for turning complex problems into practical solutions.</p>
          </div>
          <aside className="philosophy">
            <p className="philosophy-label font-mono text-accent">MY PHILOSOPHY</p>
            <p className="philosophy-content">Understand the problem.<br />Design with purpose. Build with care.</p>
          </aside>
        </div>

        <div className="workflow-wrap">
          <p className="workflow-label font-mono text-muted">HOW I APPROACH SOFTWARE</p>
          <ol className="workflow" aria-label="Engineering workflow">
            {workflow.map(([title, description], index) => (
              <li className="workflow-step" key={title}>
                <span className="workflow-number" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </AboutReveal>
  );
}
