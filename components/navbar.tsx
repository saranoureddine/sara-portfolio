"use client";

import { useEffect, useState } from "react";
import { links } from "./links";
import { MobileMenu } from "./mobile-menu";

type SectionId = "home" | "about" | "experience" | "projects" | "skills" | "education" | "contact";

const navigationItems: readonly { label: string; id: Exclude<SectionId, "home" | "contact"> }[] = [
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Skills", id: "skills" },
  { label: "Education", id: "education" },
];

function Navigation({ active }: { active: SectionId }) {
  return (
    <>
      <a href="#home" aria-current={active === "home" ? "page" : undefined}>Home</a>
      {navigationItems.map(({ label, id }) => (
        <a key={id} href={id === "projects" ? links.projects ?? `#${id}` : `#${id}`} aria-current={active === id ? "page" : undefined}>
          {label}
        </a>
      ))}
    </>
  );
}

export function Navbar() {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    const updateActiveSection = () => {
      const offset = document.querySelector("header")?.getBoundingClientRect().height ?? 84;
      const sections = ["about", "experience", "projects", "skills", "education", "contact"] as const;
      let current: SectionId = "home";
      for (const id of sections) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= offset + 72) current = id;
      }
      setActive(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header id="home" className="sticky top-0 z-10 border-b border-line bg-background/85 backdrop-blur-md">
      <nav aria-label="Main" className="shell flex h-18 items-center justify-between gap-4 md:h-21">
        <a href="#home" aria-label="Sara Nour Eddine home" className="mr-auto text-[1.85rem] font-bold tracking-[-0.065em]">
          SN<span className="text-accent">.</span>
        </a>
        <div className="navigation hidden md:flex"><Navigation active={active} /></div>
        <a className="contact" href="#contact" aria-current={active === "contact" ? "page" : undefined}>Contact</a>
        <MobileMenu><Navigation active={active} /></MobileMenu>
      </nav>
    </header>
  );
}
