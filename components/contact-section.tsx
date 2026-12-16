import type { CSSProperties } from "react";
import { Destination } from "./destination";
import { DigitalPortal } from "./digital-portal";
import { Icon } from "./icon";
import { links } from "./links";
import { ProjectReveal as ScrollReveal } from "./project-reveal";
import { CopyrightYear } from "./copyright-year";
import s from "./contact.module.css";

const endpoints = [
  { name: "Email", href: "mailto:sarahnoureddin29@gmail.com", icon: "Email" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sara-nour-eddine", icon: "LinkedIn" },
  { name: "GitHub", href: "https://github.com/saranoureddine", icon: "GitHub" },
  { name: "Resume", href: links.cv, icon: "download" },
] as const;

function ConnectionNetwork() {
  return (
    <div className={s.network}>
      <DigitalPortal />
      <div className={s.routes}>
        {endpoints.map(({ name, href, icon }, index) => {
          const resume = name === "Resume";
          const content = <>
            <Icon name={icon} />
            <span>{name}{resume && <small> / Download CV</small>}</span>
            <Icon name="arrow" />
          </>;
          // Each route spans one row. Its start is always at the gateway's midpoint.
          const start = 200 - index * 100;
          const bend = index === 0 || index === 3 ? 28 : 54;
          const sign = index < 2 ? -1 : 1;
          const route = `M0 ${start}H${bend-6}Q${bend} ${start} ${bend} ${start+sign*9}V${50-sign*9}Q${bend} 50 ${bend+6} 50H100`;
          return (
            <div key={name} className={s.row} style={{ "--delay": (3300 + index * 200) + "ms" } as CSSProperties}>
              <svg className={s.route} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={route} pathLength="1"/>
                <path d={route} pathLength="1" className={s.signal}/>
              </svg>
              {resume ? (
                <Destination href={href} download className={s.endpoint} unavailable="CV not yet available.">{content}</Destination>
              ) : (
                <a className={s.endpoint} href={href} target={name === "Email" ? undefined : "_blank"} rel="noopener noreferrer">{content}</a>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className={s.contact}>
      <ScrollReveal className={"shell " + s.layout}>
        <header className={s.intro}>
          <p className="section-label font-mono text-accent">06 / CONTACT</p>
          <h2 id="contact-title">Open the next <span className="block text-accent">opportunity.</span></h2>
          <p className={s.description}>Let&apos;s build something meaningful together. I&apos;m open to software engineering opportunities, innovative projects, and meaningful collaborations.</p>
          <p className={s.status}>Open to opportunities</p>
        </header>
        <ConnectionNetwork />
      </ScrollReveal>
    </section>
  );
}

export function PortfolioFooter() {
  return (
    <footer className={"shell " + s.footer}>
      <div className={s.brand}>
        <span aria-hidden="true">SN<span className="text-accent">.</span></span>
        <div><b>Sara Nour Eddine</b><br/>Software Engineer</div>
      </div>
      <p>© <CopyrightYear /> · Designed &amp; developed by Sara Nour Eddine.</p>
      <a href="#top">Back to top <Icon name="arrow"/></a>
    </footer>
  );
}
