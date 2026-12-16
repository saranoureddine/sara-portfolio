import { Destination } from "./destination";
import { Editor } from "./editor";
import { Icon } from "./icon";
import { links } from "./links";

export function Hero() {
  return (
    <section aria-labelledby="title" className="hero shell">
      <div>
        <p className="intro hero-item hero-intro flex items-center gap-3 font-mono text-accent">
          HELLO, I&apos;M SARA NOUR EDDINE
        </p>
        <h1 id="title" className="hero-item hero-heading font-semibold">
          Software<br />Engineer<span className="text-accent">.</span>
        </h1>
        <p className="hero-item hero-subtitle subtitle font-medium">
          Building reliable software and <span className="text-accent">intelligent systems.</span>
        </p>
        <p className="hero-item hero-description description text-muted">
          Full-stack development, backend engineering, and applied artificial intelligence.
        </p>
        <div className="actions flex flex-wrap gap-3">
          <Destination className="action primary hero-item hero-cta-primary" href={links.projects} unavailable="Projects coming soon.">
            Explore My Work <Icon name="arrow" />
          </Destination>
          <Destination className="action hero-item hero-cta-secondary" download href={links.cv} unavailable="CV not yet available.">
            <Icon name="download" /> Download CV
          </Destination>
        </div>
        <div className="-ml-2 mt-7 flex gap-3 text-muted">
          {(["GitHub", "LinkedIn", "Email"] as const).map((name) => (
            <Destination key={name} label={name} href={links[name]} className={`social hero-item hero-social hero-social-${name.toLowerCase()} grid size-10 place-items-center hover:text-accent`}
              unavailable={`${name} not yet available.`}>
              <Icon name={name} />
            </Destination>
          ))}
        </div>
      </div>
      <Editor />
    </section>
  );
}
