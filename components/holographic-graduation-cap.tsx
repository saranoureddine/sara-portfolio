import styles from "./education.module.css";

export function HolographicGraduationCap() {
  return <div className={styles.holoCap} aria-label="Holographic graduation cap illustration" role="img">
    <svg viewBox="0 0 240 165" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="capTop" x1="120" y1="12" x2="120" y2="96" gradientUnits="userSpaceOnUse"><stop stopColor="#327578" stopOpacity=".95" /><stop offset="1" stopColor="#17343D" stopOpacity=".9" /></linearGradient>
        <linearGradient id="capBody" x1="80" y1="70" x2="170" y2="140" gradientUnits="userSpaceOnUse"><stop stopColor="#17343D" stopOpacity=".92" /><stop offset="1" stopColor="#183741" stopOpacity=".96" /></linearGradient>
      </defs>
      <path d="M57 65V108Q120 146 183 108V65" fill="url(#capBody)" stroke="currentColor" strokeWidth="1.3" />
      <path d="M20 53 120 12l100 41-100 43Z" fill="url(#capTop)" stroke="currentColor" strokeWidth="1.4" />
      <path d="M20 53v6l100 43 100-43v-6l-100 43Z" fill="#173D43" stroke="currentColor" strokeWidth="1.2" />
      <path d="M61 93v17M91 98v25M122 104v12M153 93v29" stroke="currentColor" strokeOpacity=".18" strokeWidth=".8" />
      <ellipse cx="120" cy="53" rx="7" ry="3.5" fill="#347E80" stroke="currentColor" />
      <path d="M120 53 205 58v55" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="205" cy="115" r="3.5" fill="currentColor" />
      <path d="m202 119-5 20h16l-5-20Z" fill="#347E80" stroke="currentColor" />
    </svg>
  </div>;
}
