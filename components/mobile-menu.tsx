"use client";

import { useRef, type ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDetailsElement>(null);
  return (
    <details className="group md:hidden" ref={menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Navigation menu" className="grid size-11 cursor-pointer place-items-center list-none">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="1.7" aria-hidden>
          <path className="group-open:hidden" d="M2 6h20M2 12h20M2 18h20"/>
          <path className="hidden group-open:block" d="m4 4 16 16M4 20 20 4"/>
        </svg>
      </summary>
      <div className="navigation absolute inset-x-0 top-full flex flex-col border-y border-line bg-surface p-5 shadow-xl"
        onClick={(event) => {
          if ((event.target as Element).closest("a") && menu.current) menu.current.open = false;
        }}>
        {children}
      </div>
    </details>
  );
}