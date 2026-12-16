"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ProjectReveal({ children, className = "", threshold = .2 }: { children: ReactNode; className?: string; threshold?: number }) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove("reveal-pending");
      element.classList.add("reveal-visible");
      observer.disconnect();
    }, { threshold });

    observer.observe(element);
    element.classList.add("reveal-pending");
    return () => observer.disconnect();
  }, [threshold]);

  return <div ref={revealRef} className={`project-reveal ${className}`}>{children}</div>;
}
