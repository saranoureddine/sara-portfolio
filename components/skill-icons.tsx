import { Icon } from "./icon";
import type { Layer, Technology } from "./skills-data";

const marks = {
  PHP: <><ellipse cx="12" cy="12" rx="11.5" ry="6.3" fill="none" stroke="currentColor" />
    <path fillRule="evenodd" d="M4 9.4h3q4 0 2 4-1 1.4-3 1.4H5l-.5 2H3zm1.6 1.2-.5 3h1q1.6 0 1.8-2 0-1-1-1zM10.7 7.5h1.6l-.4 2h1.5q2.3 0 1.8 2l-.7 3.3H13l.6-3q.2-1.2-1-1.2h-1l-.8 4.2H9.3zM16.3 9.4h3q4 0 2 4-1 1.4-3 1.4h-1l-.5 2h-1.6zm1.4 1.2-.5 3h1q1.6 0 1.8-2 0-1-1-1z"/></>,
  Python: [0, 180].map(angle => <path key={angle} transform={`rotate(${angle} 12 12)`} opacity={angle ? .7 : 1}
    fillRule="evenodd" d="M12 1Q6.6 1 6.6 4v2h5.6v1H4Q1 7 1 12.5T4 18h1.6v-2.6q0-4 4-4h4.6q3.2 0 3.2-3.3V4Q17.4 1 12 1M9 3a1 1 0 1 0 0 2 1 1 0 1 0 0-2"/>),
  Git: <path fillRule="evenodd" d="M10.7 1q1.3-1.3 2.6 0l9.7 9.7q1.3 1.3 0 2.6L13.3 23q-1.3 1.3-2.6 0L1 13.3q-1.3-1.3 0-2.6l7-7 2.6 2.6A2 2 0 0 0 11 9v6a2 2 0 1 0 1.6 0V9.4l2.8 2.8a2 2 0 1 0 1-1.3l-2.8-2.8a2 2 0 0 0-2-3L9 2.6Z"/>,
  Docker: <path d="M0 11h17q2 0 2-1-1-2 0-4 2 1 2 3 2-.5 3 .5-1 2-4 2.5-3 9-12 8-7-.5-8-9M2 8h3v2.5H2zm3.5 0h3v2.5h-3zM9 8h3v2.5H9zm3.5 0h3v2.5h-3zM5.5 5h3v2.5h-3zM9 5h3v2.5H9zm0-3h3v2.5H9z"/>,
  Postman: <><circle cx="12" cy="12" r="11"/><path fill="var(--color-background)" d="m4 20 3-5 2 2zm3-6 7-7a2 2 0 0 1 3 3l-7 7-1-1 7-7-8 6zM16 5a2 2 0 1 0 4 0 2 2 0 1 0-4 0"/></>,
  Navicat: <><ellipse cx="12" cy="6" rx="8" ry="3" fill="none" stroke="currentColor"/><path d="M4 6v10c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 11c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
  "Swagger / OpenAPI": <><path d="M5 2.5h9l5 5V21.5H5z" fill="none"/><path d="M14 2.5v5h5M9 11l-2 2.5L9 16m6-5 2 2.5-2 2.5m-4-5h2"/></>,
};

export function TechnologyIcon({ name }: { name: Technology }) {
  if (name === "GitHub") return <Icon name="GitHub" />;
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      {name === "JavaScript" || name === "TypeScript" ? <>
        <rect x="1" y="1" width="22" height="22" rx="2"/>
        <text x="21" y="20" textAnchor="end" fontSize="13" fontWeight="bold" fill="var(--color-background)">
          {name === "JavaScript" ? "JS" : "TS"}
        </text>
      </> : marks[name]}
    </svg>
  );
}

const diagrams = {
  browser: <><rect x="2" y="4" width="24" height="20" rx="2"/><path d="M2 10h24M6 7h.1M9 7h.1M11 14l-3 3 3 3m6-6 3 3-3 3"/></>,
  server: <><rect x="3" y="3" width="22" height="9" rx="2"/><rect x="3" y="16" width="22" height="9" rx="2"/><path d="M7 7.5h.2M7 20.5h.2M16 7.5h5m-5 13h5"/></>,
  database: <><ellipse cx="14" cy="7" rx="10" ry="4"/><path d="M4 7v14a10 4 0 0 0 20 0V7M4 14a10 4 0 0 0 20 0"/></>,
  network: <><path d="m6 9 6-4m4 0 6 4M6 19l6 4m4 0 6-4M4 12v4m20-4v4M6 11l6 3-6 3m16-6-6 3 6 3M14 6v6m0 4v6"/>
    {[[4,10],[4,18],[14,4],[14,14],[14,24],[24,10],[24,18]].map(([x,y]) => <circle key={x+"-"+y} cx={x} cy={y} r="2"/>)}</>,
};

export function LayerIcon({ name }: { name: Layer["icon"] }) {
  return <svg aria-hidden="true" width="30" height="30" viewBox="0 0 28 28" fill="none"
    stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{diagrams[name]}</svg>;
}
