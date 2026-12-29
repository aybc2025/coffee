import { memo } from 'react';
import css from './SkyWindow.module.css';

// `progress` runs 0 to 1 over the shift: the sun climbs and pink dawn turns to blue morning.
function SkyWindow({ progress }) {
  const x = 330 - progress * 285;
  const y = 180 - Math.sin(progress * 2.3) * 120;
  return (
    <svg className={css.sky} viewBox="0 0 375 300" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f0809a" /><stop offset="1" stopColor="#ffd0a0" /></linearGradient>
        <linearGradient id="day" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#7cc4ee" /><stop offset="1" stopColor="#ffe9c9" /></linearGradient>
      </defs>
      <rect width="375" height="300" fill="url(#dawn)" />
      <rect className={css.day} width="375" height="300" fill="url(#day)" opacity={progress} />
      <g className={css.sun} style={{ transform: `translate(${x}px, ${y}px)` }}>
        <circle r="58" fill="#fff" opacity="0.25" /><circle r="34" fill="#ffd23f" />
      </g>
      <path d="M0 190h40v-34h46v20h38v-52h50v40h44v-24h52v46h40v-30h65v144H0z" fill="#d9809a" opacity="0.5" />
      <path d="M0 230h60v-26h54v20h70v-34h48v30h66v-20h77v100H0z" fill="#8a4f8f" opacity="0.6" />
    </svg>
  );
}

export default memo(SkyWindow);
