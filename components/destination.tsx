"use client";

import { useState, type ReactNode } from "react";

type Props = {
  href?: string;
  label?: string;
  className?: string;
  download?: boolean;
  children: ReactNode;
  unavailable: string;
};

export function Destination({ href, label, className, children, download, unavailable }: Props) {
  const [show, setShow] = useState(false);

  if (href) {
    return <a aria-label={label} className={className} href={href} download={download}>{children}</a>;
  }

  return (
    <button
      type="button"
      aria-label={label}
      className={`relative ${className ?? ""}`}
      onClick={() => setShow(!show)}
      onBlur={() => setShow(false)}
      onKeyDown={(event) => { if (event.key === "Escape") setShow(false); }}
    >
      {children}
      <span role="status" className={show ? "notice" : "sr-only"}>
        {show && unavailable}
      </span>
    </button>
  );
}