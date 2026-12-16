"use client";

import { useEffect, useState } from "react";
import { TypingCode } from "./typing-code";

function PythonMark() {
  return (
    <svg aria-hidden width="18" height="18" viewBox="0 0 24 24">
      {["#60a4dc", "#ffd469"].map((fill, i) => (
        <path key={fill} fill={fill} fillRule="evenodd" transform={"rotate(" + (180 * i) + " 12 12)"}
          d="M12 1Q6.7 1 6.7 4v2H12v1H4Q1 7 1 12t3 5h1.7v-2.3q0-3.2 3.5-3.2h5.6q2.5 0 2.5-2.5V4Q17.3 1 12 1ZM9.4 3a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z"/>
      ))}
    </svg>
  );
}

export function Editor() {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      const frame = window.requestAnimationFrame(() => setOpened(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const timer = window.setTimeout(() => setOpened(true), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <figure className={`editor min-w-0 font-mono ${opened ? "editor-open" : "editor-opening"}`}>
      <figcaption className="relative flex h-14 items-center justify-center gap-2 border-b border-line bg-surface text-sm">
        <span className="lights" aria-hidden />
        <PythonMark /> engineer.py
      </figcaption>
      <TypingCode startTyping={opened} />
      <div aria-hidden className="flex items-center gap-5 border-t border-line bg-surface px-5 py-3 text-xs text-muted">
        <span className="mr-auto flex items-center gap-2">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="4" cy="3" r="2"/><circle cx="4" cy="13" r="2"/><circle cx="12" cy="4" r="2"/>
            <path d="M4 5v6m8-5q0 4-8 4"/>
          </svg>main
        </span>
        <span>UTF-8</span><span>Python</span>
      </div>
    </figure>
  );
}
