import s from "./contact.module.css";

const frame = "M80 28H240L272 60V326L250 348H70L48 326V60Z";
const opening = "M90 52H230L248 70V318L236 330H84L72 318V70Z";

export function DigitalPortal() {
  return (
    <svg className={s.portal} viewBox="0 0 320 400" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="steel" x2=".3" y2="1">
          <stop stopColor="#425e70"/><stop offset=".25" stopColor="#172c3b"/>
          <stop offset=".7" stopColor="#0b1624"/><stop offset="1" stopColor="#294555"/>
        </linearGradient>
        <linearGradient id="door">
          <stop stopColor="#0e1c2c"/><stop offset=".86" stopColor="#203748"/><stop offset="1" stopColor="#34545b"/>
        </linearGradient>
        <linearGradient id="passage" x2="0" y2="1">
          <stop stopColor="#113b43"/><stop offset=".55" stopColor="#186665"/>
          <stop offset=".94" stopColor="#60e6cb"/><stop offset="1" stopColor="#eaffff"/>
        </linearGradient>
        <linearGradient id="projection" x2="0" y2="1">
          <stop stopColor="#9effee" stopOpacity=".72"/><stop offset="1" stopColor="#44dec9" stopOpacity="0"/>
        </linearGradient>
        <clipPath id="portal-opening"><path d={opening}/></clipPath>
        <g id="shutter">
          <path d="M65 46H160V340H65Z" fill="url(#door)" stroke="#71959e"/>
          <path d="M76 65H130L148 83V298L129 318H76Z" fill="#0e1c29" stroke="#486575"/>
          <path d="M80 74H126L141 89V291L124 309H80Z" fill="url(#steel)"/>
          <path d="M156 54V330M145 165V217" stroke="#66e3d2" strokeWidth="2"/>
          <path d="M78 130L98 150V235L78 255M129 94V128M129 257V291" stroke="#73949e"/>
        </g>
      </defs>
      <g stroke="#345664" strokeWidth=".7" opacity=".65">
        {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${60+i*20} 330L${-100+i*52} 398`}/>)}
        <path d="M26 344H294M0 358H320M0 377H320M0 397H320"/>
      </g>
      <path d={frame} fill="url(#steel)" stroke="#587481"/>
      <path d="M84 37H236L263 64V322L245 340H75L57 322V64Z" stroke="#07131f" strokeWidth="6"/>
      <path d={opening} fill="#0d1d2b"/>
      <g clipPath="url(#portal-opening)">
        <g className={s.light}>
          <path d={opening} fill="url(#passage)"/>
          <path d="M72 70L117 127H203L248 70M117 127V330M203 127V330M96 330V102H224V330" stroke="#aaffee" opacity=".23"/>
          <path d="M80 330V80H240V330" stroke="#bcfff4" opacity=".55" strokeWidth="3"/>
          {Array.from({length: 24}, (_,i) => <circle key={i} cx={90+(i*47)%142} cy={95+(i*79)%223}
            r={i%3 === 0 ? 1.5 : .8} fill="#dcfffa" opacity=".75"/>)}
        </g>
        <use href="#shutter" className={s.door}/>
        <g transform="translate(320 0) scale(-1 1)"><use href="#shutter" className={s.door}/></g>
      </g>
      <path d={opening} stroke="#6c9d9e" strokeWidth="2"/>
      <g className={s.outline} stroke="currentColor" strokeWidth="1.5">
        <path pathLength="1" d={frame}/><path pathLength="1" d={opening}/>
      </g>
      <path d="M117 42H203M54 103V146M266 103V146M54 238V281M266 238V281" stroke="currentColor" strokeWidth="2"/>
      <g className={s.light}>
        <path d="M85 330H235L319 400H1Z" fill="url(#projection)"/>
        <path d="M85 330H235M74 337H246" stroke="#ddfff9" strokeWidth="2"/>
      </g>
    </svg>
  );
}
