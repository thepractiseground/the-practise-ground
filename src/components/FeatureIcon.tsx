/**
 * Drawn line icons on a coloured, outlined tile (matches the bold card style).
 * Pages keep their emoji in data (`icon: "🆓"`); this maps each emoji to an
 * SVG so the look is the same on every phone and computer. Unknown emoji fall
 * back to the emoji itself.
 */
import type { ReactNode } from "react";

type Icon = { tile: string; paths: ReactNode };

const YELLOW = "#ffd23f", PINK = "#ff9ec4", BLUE = "#8fd3ff", GREEN = "#a8ec9c",
  ORANGE = "#ffb36b", LILAC = "#c9b6ff", MINT = "#7ee8d0", CORAL = "#ff9f8f";

const book = <><path d="M2 5h6a4 4 0 014 4v12a3 3 0 00-3-3H2z" /><path d="M22 5h-6a4 4 0 00-4 4v12a3 3 0 013-3h7z" /></>;
const globe = <><circle cx="12" cy="12" r="9" /><path d="M3 12h18" /><path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" /></>;
const pencil = <><path d="M4 20l1.2-4.6L16 4.6a2.1 2.1 0 013 3L8.2 18.4z" /><path d="M14 7l3 3" /></>;

const ICONS: Record<string, Icon> = {
  "🆓": { tile: GREEN, paths: <><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13M19 12v9H5v-9" /><path d="M7.5 8a2.5 2.5 0 010-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 010 5" /></> },
  "📊": { tile: BLUE, paths: <><path d="M3 3v18h18" /><path d="M8 17v-6M13 17V7M18 17v-4" /></> },
  "🎯": { tile: CORAL, paths: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></> },
  "🧠": { tile: YELLOW, paths: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" /></> },
  "📱": { tile: LILAC, paths: <><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M11 18h2" /></> },
  "📚": { tile: ORANGE, paths: book },
  "📖": { tile: ORANGE, paths: book },
  "🎓": { tile: LILAC, paths: <><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /><path d="M22 9v6" /></> },
  "🌍": { tile: MINT, paths: globe },
  "🌐": { tile: MINT, paths: globe },
  "✅": { tile: GREEN, paths: <><circle cx="12" cy="12" r="9" /><path d="M8 12.5l2.8 2.8 5.7-5.8" /></> },
  "🚫": { tile: CORAL, paths: <><circle cx="12" cy="12" r="9" /><path d="M5.6 5.6l12.8 12.8" /></> },
  "📝": { tile: PINK, paths: pencil },
  "✏️": { tile: PINK, paths: pencil },
  "🛠️": { tile: BLUE, paths: <path d="M15 4a5 5 0 00-4.6 6.9L3 18.3 5.7 21l7.4-7.4A5 5 0 0020 9l-3 3-3-1-1-3z" /> },
  "🔬": { tile: MINT, paths: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.5-4.5" /></> },
  "⚡": { tile: YELLOW, paths: <path d="M13 2L4 14h7l-1 8 9-12h-7z" /> },
  "📋": { tile: BLUE, paths: <><rect x="5" y="4" width="14" height="18" rx="2" /><path d="M9 4V2.5h6V4M9 11h6M9 15h4" /></> },
  "🏆": { tile: YELLOW, paths: <><path d="M8 4h8v5a4 4 0 01-8 0z" /><path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4" /><path d="M12 13v4M8 21h8M10 17h4v4" /></> },
  "🧪": { tile: GREEN, paths: <><path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3" /><path d="M7 15h10" /></> },
  "🔢": { tile: BLUE, paths: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 8h4M9 6v4M13 8h4M7.5 14.5l3 3M10.5 14.5l-3 3M13 15h4M13 17.5h4" /></> },
  "📐": { tile: ORANGE, paths: <><path d="M3 21V3l18 18z" /><path d="M7 17v-4l4 4z" /><path d="M3 8h2M3 12h2" /></> },
  "⚛️": { tile: LILAC, paths: <><circle cx="12" cy="12" r="1.6" fill="currentColor" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" /></> },
  "🔤": { tile: CORAL, paths: <><path d="M3 18l4.5-12L12 18M4.7 14h5.6" /><path d="M20 18v-5.5a2.5 2.5 0 00-4.6-1.3M20 15.5c-1.7-1-5-.8-5 1.2 0 1.6 2.2 1.9 3.5 1.2" /></> },
  "🖨️": { tile: BLUE, paths: <><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></> },
  "📅": { tile: ORANGE, paths: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></> },
  "🚀": { tile: LILAC, paths: <><path d="M14 4c3-1.5 5.5-1.5 6-1 .5.5.5 3-1 6l-6 6-4-4z" /><path d="M10 11l-4-.5L4 13l4 1M13 14l.5 4L11 20l-1-4" /><circle cx="15.5" cy="8.5" r="1.5" /><path d="M6 18l-2 2" /></> },
  "💡": { tile: YELLOW, paths: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0012 3z" /></> },
  "🏳️": { tile: ORANGE, paths: <><path d="M5 21V4" /><path d="M5 4c4-2 7 2 11 0v9c-4 2-7-2-11 0" /></> },
  "🦁": { tile: ORANGE, paths: <><circle cx="12" cy="15" r="4" /><circle cx="6" cy="9" r="2" /><circle cx="10" cy="5.5" r="2" /><circle cx="14" cy="5.5" r="2" /><circle cx="18" cy="9" r="2" /></> },
  "💛": { tile: "#ffffff", paths: <path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.8C20 15.4 12 20 12 20z" fill="#ff9ec4" /> },
  "🫀": { tile: PINK, paths: <path d="M12 20s-8-4.6-8-10.2A4.3 4.3 0 0112 7a4.3 4.3 0 018 2.8C20 15.4 12 20 12 20z" /> },
  "🏛️": { tile: BLUE, paths: <><path d="M3 9l9-5 9 5z" /><path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 21h18M4 18h16" /></> },
  "🧩": { tile: MINT, paths: <path d="M4 8h4a2 2 0 114 0h4v4a2 2 0 110 4v4h-4a2 2 0 10-4 0H4v-4a2 2 0 100-4z" /> },
  "🌊": { tile: BLUE, paths: <><path d="M2 9c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0" /><path d="M2 14c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0" /><path d="M2 19c2.5-2 4.5-2 7 0s4.5 2 7 0 4.5-2 6 0" /></> },
  "⚽": { tile: GREEN, paths: <><circle cx="12" cy="12" r="9" /><path d="M12 8l3.2 2.3-1.2 3.7h-4l-1.2-3.7z" /><path d="M12 8V3.5M15.2 10.3l4.2-1.5M14 14l2.6 3.6M10 14l-2.6 3.6M8.8 10.3L4.6 8.8" /></> },
  "🍕": { tile: YELLOW, paths: <><path d="M12 21L3 6c5.5-3 12.5-3 18 0z" /><path d="M4.5 8.5c4.5-2 10.5-2 15 0" /><circle cx="10" cy="11" r="1.2" /><circle cx="14" cy="13" r="1.2" /><circle cx="12" cy="16.5" r="1" /></> },
  "🧬": { tile: PINK, paths: <><path d="M7 3c0 5 10 4 10 9s-10 4-10 9" /><path d="M17 3c0 5-10 4-10 9s10 4 10 9" /><path d="M9 6h6M9 18h6" /></> },
};

/**
 * size "md" = 56px tile (feature grids), "sm" = 40px tile (section headings),
 * "bare" = just the line icon (inside chips/tabs that already have a border).
 */
export default function FeatureIcon({ emoji, size = "md", className = "" }: { emoji: string; size?: "md" | "sm" | "bare"; className?: string }) {
  const icon = ICONS[emoji];
  if (!icon) return <span className={`text-3xl ${className}`} aria-hidden="true">{emoji}</span>;
  const px = size === "md" ? 28 : size === "sm" ? 22 : 18;
  const svg = (
    <svg viewBox="0 0 24 24" width={px} height={px} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icon.paths}
    </svg>
  );
  if (size === "bare") return <span className={`tpg-ficon-bare ${className}`} aria-hidden="true">{svg}</span>;
  return (
    <span className={`tpg-ficon ${size === "sm" ? "is-sm" : ""} ${className}`} style={{ ["--tile" as string]: icon.tile }} aria-hidden="true">
      {svg}
    </span>
  );
}
