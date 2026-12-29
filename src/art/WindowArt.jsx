import { memo } from 'react';

const PINES = [[4, 34], [30, 26], [60, 38], [92, 30], [126, 24], [158, 36], [190, 28], [222, 40], [256, 26], [288, 34], [320, 28], [350, 38], [376, 30]];
const LAMPS = [[24, 82, '#ffe9a8'], [70, 97, '#ff9c5b'], [122, 103, '#ffe9a8'], [176, 99, '#ff9c5b'], [226, 86, '#ffe9a8'], [270, 92, '#ff9c5b'], [318, 97, '#ffe9a8'], [364, 86, '#ff9c5b']];

// A strip of window with early morning outside, and a string of lamps across it.
function WindowArt() {
  return (
    <svg viewBox="0 0 390 112" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="morning" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4fa9d6" /><stop offset="1" stopColor="#c4e3e6" /></linearGradient>
      </defs>
      <rect y="-60" width="390" height="150" fill="url(#morning)" />
      <path d="M0 62Q70 28 140 58T290 50T390 60V84H0z" fill="#7fb6c4" />
      {PINES.map(([x, h]) => <path key={x} d={`M${x} ${84 - h}q3 ${h * 0.5} 14 ${h}h-28q11-${h * 0.5} 14-${h}z`} fill="#1f4d4f" />)}
      <rect y="82" width="390" height="10" fill="#e2ba94" />
      <path d="M-5 74Q100 118 200 82T395 74" stroke="#2c1a10" strokeWidth="2.500" fill="none" />
      {LAMPS.map(([x, y, fill]) => (
        <g key={x}><rect x={x - 3} y={y - 5} width="6" height="6" fill="#2c1a10" /><circle cx={x} cy={y + 5} r="6" fill={fill} /></g>
      ))}
    </svg>
  );
}

export default memo(WindowArt);
