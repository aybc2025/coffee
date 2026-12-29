import { memo, useId } from 'react';
import { DRINK_ART } from './DrinkIcon.jsx';

const BOTTOM = 140;
const COFFEE = '#4a1a10';
const CUP = '#fff0e8';
const RIM = '#ffe0d2';

// The next cup to fill leans towards the player, so its open top shows.
function OpenRim({ left, width, top }) {
  const cx = left + width / 2;
  return (
    <>
      <ellipse cx={cx} cy={top - 4} rx={width / 2 + 9} ry="15" fill={CUP} stroke="#fff" strokeWidth="3" />
      <ellipse cx={cx} cy={top - 4} rx={width / 2 - 1} ry="9" fill="#d9b8ab" />
    </>
  );
}

// A finished drink: lid on, paper sleeve with the points.
function Served({ left, width, top, points }) {
  return (
    <>
      <path d={`M${left - 7} ${top - 2}h${width + 14}v9H${left - 7}zM${left} ${top - 15}h${width}l3 13H${left - 3}z`} fill="#fff" stroke={RIM} strokeWidth="2" />
      <path d={`M26 ${BOTTOM - 62}h58l-5 42H31z`} fill="#d9a878" />
      <text x="55" y={BOTTOM - 31} textAnchor="middle" fontSize="28" fontFamily="Karantina, Impact, sans-serif" fontWeight="700" fill="#24530a">{points}</text>
    </>
  );
}

// `items` is a comma-separated string, so memo can compare it.
function CupArt({ items, fill = 0, phase = 'idle', selected = false, points = 0 }) {
  const clip = useId();
  const list = items ? items.split(',') : [];
  const large = list.length > 1;
  const top = large ? 18 : 52;
  const height = BOTTOM - top;
  const [left, width] = large ? [20, 70] : [24, 62];
  const body = `M${left} ${top}h${width}L80 ${BOTTOM}H30z`;
  const pouring = phase === 'pouring' || phase === 'ready';
  const over = phase === 'overflowed';
  const level = BOTTOM - height * fill;
  const stickers = phase === 'served' || phase === 'discarded' ? [] : list;
  return (
    <svg viewBox="0 0 110 150" aria-hidden="true">
      <clipPath id={clip}><path d={body} /></clipPath>
      {pouring && <rect x="53" y="-400" width="4" height={level + 402} fill={COFFEE} />}
      <path d={body} fill={CUP} stroke={selected ? '#fff' : 'none'} strokeWidth="9" strokeLinejoin="round" paintOrder="stroke" />
      <g clipPath={`url(#${clip})`}>
        {(pouring || over) && <rect y={level} width="110" height={height} fill={COFFEE} opacity={over ? 0.25 : 1} />}
        <path d="M74 0h40v150H67z" fill="#3a2013" opacity="0.1" />
      </g>
      {selected && !pouring ? <OpenRim left={left} width={width} top={top} /> : <rect x={left - 6} y={top - 9} width={width + 12} height="11" rx="4" fill={RIM} />}
      {over && <path d={`M${left - 7} ${top - 10}h${width + 14}v18q-5 24-13 6-8-9-15 13-9 13-15-8-9-9-17 8-8 8-11-8z`} fill={COFFEE} />}
      {stickers.map((drink, i) => (
        // A cup holds at most two, and they never reorder.
        <g key={i} transform={`translate(37 ${98 - i * 38}) scale(0.9)`}>
          <circle cx="20" cy="20" r="21" fill="#fff" />
          <g transform="translate(5 5) scale(0.75)">{DRINK_ART[drink]}</g>
        </g>
      ))}
      {phase === 'served' && <Served left={left} width={width} top={top} points={points} />}
      {phase === 'wrong' && <path d="M32 78l46 46M78 78l-46 46" stroke="#c13d2c" strokeWidth="13" strokeLinecap="round" />}
      {phase === 'discarded' && (
        <g transform="translate(39 84) scale(0.8)" fill="#c13d2c"><path d="M6 12h28l-3 26H9zM4 5h11l2-4h6l2 4h11v4H4z" /></g>
      )}
    </svg>
  );
}

export default memo(CupArt);
