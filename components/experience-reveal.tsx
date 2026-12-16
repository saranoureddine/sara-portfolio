"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ExperienceReveal({ children }: { children: ReactNode }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove("experience-pending");
      element.classList.add("experience-visible");
      observer.disconnect();
    }, { threshold: 0.15 });

    observer.observe(element);
    element.classList.add("experience-pending");
    return () => observer.disconnect();
  }, []);

  return <div ref={revealRef} className="experience-reveal">{children}</div>;
}
