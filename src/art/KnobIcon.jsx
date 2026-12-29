const line = { stroke: 'currentColor', strokeWidth: 4, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const drop = 'M0-8C5-2 7 1 7 4a7 7 0 0 1-14 0C-7 1-5-2 0-8z';
const drops = (
  <g fill="currentColor">
    {[[20, 9], [8, 21], [32, 21], [20, 32]].map(([x, y]) => <path key={`${x}-${y}`} d={drop} transform={`translate(${x} ${y}) scale(0.78)`} />)}
  </g>
);
const bin = (
  <g fill="currentColor"><path d="M9 14h22l-3 23H12z" /><path d="M6 9l27-5 1 4L7 13z" /><path d="M16 5l8-2 1 3-8 2z" /></g>
);

const ICONS = {
  drops,
  serve: (
    <>
      <path d="M11 17h18l-2.500 20h-13zM9 13h22v4H9z" fill="currentColor" />
      <path d="M14 9q-3-3 0-6M20 9q-3-3 0-6M26 9q-3-3 0-6" {...line} strokeWidth="2.500" />
    </>
  ),
  bin,
};
const FOR_PHASE = { ready: 'serve', wrong: 'bin', overflowed: 'bin' };

export default function KnobIcon({ phase }) {
  return <svg viewBox="0 0 40 40" aria-hidden="true">{ICONS[FOR_PHASE[phase] ?? 'drops']}</svg>;
}
