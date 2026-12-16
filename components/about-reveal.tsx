"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function AboutReveal({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.remove("about-pending");
      section.classList.add("about-visible");
      observer.disconnect();
    }, { threshold: 0.26 });

    observer.observe(section);
    section.classList.add("about-pending");
    return () => observer.disconnect();
  }, []);

  return <section id="about" ref={sectionRef} className="about">{children}</section>;
}
