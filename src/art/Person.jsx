// hair: short, long, cap, curls or bun
const LOOKS = [
  { skin: '#8d5236', hair: '#241640', top: '#1f7a78', style: 'short' },
  { skin: '#f0bd96', hair: '#a5421c', top: '#172b7a', style: 'long' },
  { skin: '#c98a5e', hair: '#3a2015', top: '#e58b2a', style: 'cap' },
  { skin: '#5f3623', hair: '#120b1f', top: '#7a4bb0', style: 'curls' },
  { skin: '#f6cfae', hair: '#d9a13a', top: '#b8456b', style: 'short' },
  { skin: '#e3ab80', hair: '#d8d3e0', top: '#4a5a2a', style: 'bun' },
  { skin: '#704228', hair: '#2a1710', top: '#e9c9a8', style: 'long' },
];
const INK = '#1b1030';

const BEHIND = {
  long: (c) => <path d="M24 50C20 8 84 8 80 50v40H24z" fill={c.hair} />,
  bun: (c) => <circle cx="52" cy="16" r="12" fill={c.hair} />,
  curls: (c) => [[28, 38], [36, 22], [52, 16], [68, 22], [76, 38], [27, 54], [77, 54]].map(([x, y]) => (
    <circle key={`${x}-${y}`} cx={x} cy={y} r="13" fill={c.hair} />
  )),
};
const FRONT = {
  short: (c) => <path d="M27 46C24 10 80 10 77 46 70 40 66 32 62 32 50 38 36 36 27 46z" fill={c.hair} />,
  long: (c) => <path d="M28 48C28 16 76 16 76 48 64 44 54 38 50 30 46 40 38 46 28 48z" fill={c.hair} />,
  bun: (c) => <path d="M28 44C28 18 76 18 76 44 66 32 38 32 28 44z" fill={c.hair} />,
  curls: (c) => <path d="M29 42q6-14 23-14t23 14q-8-7-23-7t-23 7z" fill={c.hair} />,
  cap: (c) => <><path d="M27 38C27 14 77 14 77 38z" fill={c.top} /><rect x="22" y="35" width="60" height="7" rx="3.5" fill={INK} /></>,
};

export default function Person({ look, annoyed = false }) {
  const c = LOOKS[look];
  const stroke = { stroke: INK, strokeWidth: 2.5, fill: 'none', strokeLinecap: 'round' };
  return (
    <svg viewBox="0 0 104 118" aria-hidden="true">
      {BEHIND[c.style]?.(c)}
      <path d="M8 118c0-26 16-34 44-34s44 8 44 34z" fill={c.top} />
      <path d="M42 70h20v16q-10 9-20 0z" fill={c.skin} />
      <path d="M42 77q10 7 20 0v5q-10 8-20 0z" fill={INK} opacity="0.14" />
      <rect x="29" y="24" width="46" height="54" rx="22" fill={c.skin} />
      {FRONT[c.style](c)}
      <circle cx="43" cy="53" r="3.2" fill={INK} />
      <circle cx="61" cy="53" r="3.2" fill={INK} />
      {annoyed && <path d="M38 44l9 3M66 44l-9 3" {...stroke} />}
      <path d={annoyed ? 'M45 68q7-6 14 0' : 'M44 63q8 7 16 0'} {...stroke} />
    </svg>
  );
}
