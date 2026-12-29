import { memo, useId } from 'react';
import { POUR } from '../config/constants.js';
import { DRINK_ART } from './DrinkIcon.jsx';

const BOTTOM = 140;
const COFFEE = '#4a2318';

// `items` is a comma-separated string, so memo can compare it.
function CupArt({ items, fill, pouring = false, selected = false }) {
  const clip = useId();
  const list = items ? items.split(',') : [];
  const large = list.length > 1;
  const top = large ? 18 : 52;
  const height = BOTTOM - top;
  const [left, width] = large ? [20, 70] : [24, 62];
  const body = `M${left} ${top}h${width}L80 ${BOTTOM}H30z`;
  const over = fill >= POUR.overflow;
  const level = BOTTOM - height * Math.min(fill, 1);
  return (
    <svg viewBox="0 0 110 150" aria-hidden="true">
      <clipPath id={clip}><path d={body} /></clipPath>
      {pouring && !over && <rect x="52" y="-400" width="6" height={level + 402} fill={COFFEE} />}
      <path d={body} fill="#fff8f0" stroke={selected ? '#ffd23f' : 'none'} strokeWidth="11" strokeLinejoin="round" paintOrder="stroke" />
      <g clipPath={`url(#${clip})`}>
        <rect y={level} width="110" height={height} fill={COFFEE} />
        <path d="M72 0h40v150H66z" fill="#241640" opacity="0.14" />
      </g>
      <rect x={left - 6} y={top - 9} width={width + 12} height="12" rx="6" fill="#ffe6cf" />
      {over && (
        <path d={`M${left - 6} ${top - 10}h${width + 12}v16q-6 26-14 6-8-10-16 14-10 14-16-8-10-10-18 8-8 8-10-8z`} fill={COFFEE} />
      )}
      {list.map((drink, i) => (
        // A cup holds at most two, and they never reorder.
        <g key={i} transform={`translate(37 ${98 - i * 38}) scale(0.9)`}>
          <circle cx="20" cy="20" r="21" fill="#fff8f0" />
          <g transform="translate(5 5) scale(0.75)">{DRINK_ART[drink]}</g>
        </g>
      ))}
    </svg>
  );
}

export default memo(CupArt);
