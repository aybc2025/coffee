// Every drink differs in outline as well as colour. Drawn on a 40 by 40 grid.
export const DRINK_ART = {
  espresso: (
    <>
      <ellipse cx="20" cy="20" rx="12" ry="16" transform="rotate(30 20 20)" fill="#7a3b22" />
      <path d="M13 32C24 26 14 15 27 8" stroke="#2e130a" strokeWidth="3" fill="none" strokeLinecap="round" />
    </>
  ),
  cinnamon: (
    <g transform="rotate(-35 20 20)">
      <rect x="2" y="10" width="36" height="9" rx="4.5" fill="#d07a37" />
      <rect x="2" y="21" width="36" height="9" rx="4.5" fill="#a5521c" />
      <circle cx="34" cy="14.5" r="2.2" fill="#5c2a0b" />
      <circle cx="34" cy="25.5" r="2.2" fill="#5c2a0b" />
    </g>
  ),
  milk: (
    <>
      <path d="M14 3h12v7l5 7v20H9V17l5-7z" fill="#fff" stroke="#2443b5" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10.200 24q5-5 9.800 0t9.800 0v11.800H10.200z" fill="#8fb4ff" />
    </>
  ),
  cocoa: (
    <>
      <rect x="6" y="6" width="28" height="28" rx="4" fill="#5a2c1c" transform="rotate(8 20 20)" />
      <g fill="#8a4a31" transform="rotate(8 20 20)">
        <rect x="9" y="9" width="10" height="10" rx="2" /><rect x="21" y="9" width="10" height="10" rx="2" />
        <rect x="9" y="21" width="10" height="10" rx="2" /><rect x="21" y="21" width="10" height="10" rx="2" />
      </g>
    </>
  ),
  mint: (
    <>
      <path d="M20 38C4 30 6 12 20 3c14 9 16 27 0 35z" fill="#2f9e63" />
      <path d="M20 37V10M20 18l-6-4M20 18l6-4M20 26l-7-4M20 26l7-4" stroke="#125c36" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </>
  ),
};

export default function DrinkIcon({ drink }) {
  return <svg viewBox="0 0 40 40" aria-hidden="true">{DRINK_ART[drink]}</svg>;
}
