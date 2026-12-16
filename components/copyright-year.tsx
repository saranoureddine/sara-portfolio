"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

export function CopyrightYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => null);
  return <span className="inline-block min-w-[4ch]">{year}</span>;
}
