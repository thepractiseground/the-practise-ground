/**
 * Site logo: Mochi's face + stacked "THE / PRACTISE / GROUND" wordmark.
 * The face is the same drawing as the mascot (Mascot.tsx) and the favicon (app/icon.svg).
 */
export function MochiFace({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="4 2 112 112" width={size} height={size} aria-hidden="true" focusable="false" className="tpg-logo-face">
      <path d="M60 22 C88 22 100 44 100 70 C100 98 84 112 60 112 C36 112 20 98 20 70 C20 44 32 22 60 22 Z" fill="#f5a623" stroke="#111" strokeWidth="4" />
      <path d="M60 22 C60 15 60 11 61 7" fill="none" stroke="#111" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M61 11 C52 3 43 7 46 13 C52 15 58 14 61 11 Z" fill="#7bdc65" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M61 9 C70 0 80 4 77 11 C71 14 65 12 61 9 Z" fill="#7bdc65" stroke="#111" strokeWidth="3.5" strokeLinejoin="round" />
      <ellipse cx="46" cy="56" rx="10" ry="11" fill="#fff" stroke="#111" strokeWidth="3.5" />
      <ellipse cx="74" cy="56" rx="10" ry="11" fill="#fff" stroke="#111" strokeWidth="3.5" />
      <circle cx="47" cy="59" r="5.5" fill="#111" />
      <circle cx="75" cy="59" r="5.5" fill="#111" />
      <ellipse cx="34" cy="73" rx="6" ry="4" fill="#ff8fb1" />
      <ellipse cx="86" cy="73" rx="6" ry="4" fill="#ff8fb1" />
      <path d="M50 74 Q60 85 70 74" fill="none" stroke="#111" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="tpg-logo">
      <MochiFace size={44} />
      <span className="tpg-logo-wm">
        <span>THE</span>
        <b>PRACTISE</b>
        <span>GROUND</span>
      </span>
    </span>
  );
}
