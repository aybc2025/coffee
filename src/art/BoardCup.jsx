// A chalk drawing for the level board. Cleared levels have a cup, the next one steams,
// and levels still closed have only a saucer.
export default function BoardCup({ state }) {
  const line = { stroke: 'currentColor', strokeWidth: 2.5, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
  return (
    <svg viewBox="0 0 80 74" aria-hidden="true">
      <ellipse cx="38" cy="62" rx="30" ry="7" {...line} />
      {state === 'closed' && <ellipse cx="38" cy="61" rx="12" ry="2.500" {...line} />}
      {state !== 'closed' && (
        <>
          <path d="M16 26h44q0 34-14 35H30Q16 60 16 26z" {...line} fill={state === 'next' ? '#35a36b' : '#0b3b24'} />
          <path d="M59 32q14-1 11 10-3 9-14 9" {...line} />
        </>
      )}
      {state === 'next' && <path d="M28 18q-5-6 0-12M38 18q-5-6 0-12M48 18q-5-6 0-12" {...line} />}
    </svg>
  );
}
