"use client";

import { useEffect, useRef } from "react";
import styles from "./education.module.css";

export function EducationConnector() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    const layout = svg?.parentElement;
    const frame = layout?.querySelector("." + styles.capFrame);
    const card = layout?.querySelector("article");
    const path = svg?.querySelector("path");
    const node = svg?.querySelector("circle");
    if (!svg || !layout || !frame || !card || !path || !node) return;

    const position = () => {
      const origin = layout.getBoundingClientRect();
      const cap = frame.getBoundingClientRect();
      const degree = card.getBoundingClientRect();
      // Anchor to the stationary frame, not the floating SVG or its entrance transform.
      const x = cap.left - origin.left + cap.width * 230 / 240;
      const y = cap.top - origin.top + cap.width * 75 / 240;
      const end = degree.left - origin.left;
      const elbow = x + (end - x) * .59;
      const target = degree.top - origin.top + degree.height / 2;
      path.setAttribute("d", `M${x} ${y}H${elbow}V${target}H${end}`);
      node.setAttribute("cx", String(elbow));
      node.setAttribute("cy", String(y));
      svg.style.setProperty("--start", x + "px");
      svg.style.setProperty("--bend", elbow + "px");
      svg.style.setProperty("--base", y + "px");
      svg.style.setProperty("--target", target + "px");
    };

    const observer = new ResizeObserver(position);
    [layout, frame, card, layout.querySelector("header")].forEach(el => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <svg ref={ref} className={styles.wire} aria-hidden="true">
      <path />
      <circle r="4" />
    </svg>
  );
}
