const line = { stroke: 'currentColor', strokeWidth: 4, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const drop = <path d="M20 4C28 15 32 20 32 26a12 12 0 0 1-24 0C8 20 12 15 20 4z" fill="currentColor" />;

const ICONS = {
  idle: drop,
  filled: drop,
  pouring: <><circle cx="20" cy="20" r="13" {...line} /><path d="M20 12v8l6 4" {...line} /></>,
  ready: (
    <>
      <path d="M9 14h22l-3 22H12z" fill="currentColor" />
      <path d="M14 9q-3-3 0-6M21 9q-3-3 0-6M28 9q-3-3 0-6" {...line} strokeWidth="2.5" />
    </>
  ),
  spoiled: <><path d="M4 20h32l-4 14H8z" fill="currentColor" /><path d="M20 17V9a5 5 0 0 1 10 0" {...line} /></>,
};

export default function KnobIcon({ phase }) {
  return <svg viewBox="0 0 40 40" aria-hidden="true">{ICONS[phase]}</svg>;
}
