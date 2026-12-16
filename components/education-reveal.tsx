"use client";
import { useEffect, useRef, type ReactNode } from "react";
export function EducationReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.remove("education-pending");
      element.classList.add("education-visible");
      observer.disconnect();
    }, { threshold: 0.16 });
    element.classList.add("education-pending");
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="education-reveal">{children}</div>;
}
