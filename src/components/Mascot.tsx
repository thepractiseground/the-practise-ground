/**
 * Mochi — The Practise Ground's mascot. An original character drawn in SVG:
 * a round, sunny learner with a sprout on top ("growing with practice").
 * Moods: wave (home hero), happy (default), cheer (right answer / good score),
 * think (wrong answer / keep going). Decorative: hidden from screen readers.
 */
export type MochiMood = "wave" | "happy" | "cheer" | "think";

const INK = "#111";
const BODY = "#f5a623";
const BELLY = "#ffd98a";
const FEET = "#e86833";
const LEAF = "#7bdc65";
const CHEEK = "#ff8fb1";

export default function Mascot({ mood = "happy", size = 96, className = "" }: { mood?: MochiMood; size?: number; className?: string }) {
  const look = mood === "think" ? { dx: 2, dy: -3 } : { dx: 1, dy: 1 };
  const stroke = { stroke: INK, strokeWidth: 3, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

  return (
    <svg
      className={`mochi mochi-${mood} ${className}`}
      viewBox="0 0 120 130"
      width={size}
      height={(size * 130) / 120}
      aria-hidden="true"
      focusable="false"
    >
      {/* ground shadow */}
      <ellipse cx="60" cy="123" rx="30" ry="5" fill="rgba(0,0,0,.15)" />

      {/* feet */}
      <ellipse cx="46" cy="113" rx="10" ry="6" fill={FEET} {...stroke} />
      <ellipse cx="74" cy="113" rx="10" ry="6" fill={FEET} {...stroke} />

      {/* arms behind the body for wave/cheer */}
      {(mood === "cheer") && (
        <g className="mochi-arms-up">
          <path d="M28 70 Q12 58 14 42" fill="none" {...stroke} />
          <circle cx="14" cy="40" r="5" fill={BODY} {...stroke} />
          <path d="M92 70 Q108 58 106 42" fill="none" {...stroke} />
          <circle cx="106" cy="40" r="5" fill={BODY} {...stroke} />
        </g>
      )}
      {mood === "wave" && (
        <g className="mochi-wave-arm">
          <path d="M92 70 Q108 58 106 42" fill="none" {...stroke} />
          <circle cx="106" cy="40" r="5" fill={BODY} {...stroke} />
        </g>
      )}

      {/* body */}
      <path d="M60 22 C88 22 100 44 100 70 C100 98 84 112 60 112 C36 112 20 98 20 70 C20 44 32 22 60 22 Z" fill={BODY} {...stroke} />
      <ellipse cx="60" cy="86" rx="24" ry="19" fill={BELLY} />

      {/* sprout */}
      <path d="M60 22 C60 15 60 11 61 7" fill="none" {...stroke} strokeWidth={2.5} />
      <path d="M61 11 C52 3 43 7 46 13 C52 15 58 14 61 11 Z" fill={LEAF} {...stroke} strokeWidth={2.5} />
      <path d="M61 9 C70 0 80 4 77 11 C71 14 65 12 61 9 Z" fill={LEAF} {...stroke} strokeWidth={2.5} />

      {/* eyes */}
      <g className="mochi-eyes">
        <ellipse cx="46" cy="56" rx="10" ry="11" fill="#fff" {...stroke} strokeWidth={2.5} />
        <ellipse cx="74" cy="56" rx="10" ry="11" fill="#fff" {...stroke} strokeWidth={2.5} />
        <circle cx={46 + look.dx} cy={58 + look.dy} r="5" fill={INK} />
        <circle cx={74 + look.dx} cy={58 + look.dy} r="5" fill={INK} />
        <circle cx={47.5 + look.dx} cy={56 + look.dy} r="1.6" fill="#fff" />
        <circle cx={75.5 + look.dx} cy={56 + look.dy} r="1.6" fill="#fff" />
      </g>

      {/* cheeks */}
      <ellipse cx="34" cy="72" rx="6" ry="4" fill={CHEEK} opacity=".85" />
      <ellipse cx="86" cy="72" rx="6" ry="4" fill={CHEEK} opacity=".85" />

      {/* mouth */}
      {mood === "cheer" ? (
        <path d="M49 72 Q60 90 71 72 Z" fill="#b3261e" {...stroke} strokeWidth={2.5} />
      ) : mood === "think" ? (
        <path d="M54 78 Q60 74 67 78" fill="none" {...stroke} />
      ) : (
        <path d="M50 73 Q60 83 70 73" fill="none" {...stroke} />
      )}

      {/* arms in front: resting, or a thinking hand on the chin */}
      {(mood === "happy") && (
        <g>
          <path d="M24 78 Q14 86 19 95" fill="none" {...stroke} />
          <path d="M96 78 Q106 86 101 95" fill="none" {...stroke} />
        </g>
      )}
      {mood === "wave" && <path d="M24 78 Q14 86 19 95" fill="none" {...stroke} />}
      {mood === "think" && (
        <g>
          <path d="M24 78 Q14 86 19 95" fill="none" {...stroke} />
          <path d="M97 80 Q92 94 76 88" fill="none" {...stroke} />
          <circle cx="74" cy="87" r="5" fill={BODY} {...stroke} />
        </g>
      )}
    </svg>
  );
}
