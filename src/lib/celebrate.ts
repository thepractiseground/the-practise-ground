/**
 * Small, dependency-free celebration effects for the playful design.
 * Only runs when a preview design is active (html[data-design]) and the
 * visitor has not asked for reduced motion.
 */

export function isPlayful(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.hasAttribute("data-design");
}

function reducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

const COLOURS = ["#f5a623", "#e86833", "#1a8a7d", "#4f7cff", "#ff6fb5", "#7bdc65"];

/** Burst of confetti pieces from the centre of `el` (or the screen centre). */
export function confetti(el?: Element | null, pieces = 28) {
  if (!isPlayful() || reducedMotion()) return;
  const rect = el?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 3;
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:80;overflow:hidden";
  for (let i = 0; i < pieces; i++) {
    const p = document.createElement("i");
    const angle = Math.random() * Math.PI * 2;
    const dist = 60 + Math.random() * 120;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 60;
    const size = 6 + Math.random() * 6;
    p.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${size}px;height:${size * 0.6}px;background:${COLOURS[i % COLOURS.length]};border-radius:2px;transform:translate(-50%,-50%);`;
    p.animate(
      [
        { transform: "translate(-50%,-50%) rotate(0deg)", opacity: 1 },
        { transform: `translate(${dx}px,${dy + 140}px) rotate(${Math.random() * 720 - 360}deg)`, opacity: 0 },
      ],
      { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.4,1)", fill: "forwards" }
    );
    layer.appendChild(p);
  }
  document.body.appendChild(layer);
  window.setTimeout(() => layer.remove(), 1600);
}

const CHEERS = ["Nailed it!", "Brilliant!", "Super!", "You got it!", "Spot on!", "Great thinking!"];
const NUDGES = ["Good try! The right answer is shown in green.", "So close! Check the green one.", "Not quite — you'll get the next one!"];

export function cheer(correct: boolean, n: number): string {
  const list = correct ? CHEERS : NUDGES;
  return list[n % list.length];
}

/** Sticker title for the result screen. */
export function badgeFor(pct: number): { emoji: string; title: string } {
  if (pct >= 90) return { emoji: "🏆", title: "Quiz Champion" };
  if (pct >= 75) return { emoji: "🌟", title: "Star Learner" };
  if (pct >= 50) return { emoji: "🚀", title: "Rising Star" };
  return { emoji: "🌱", title: "Brave Beginner" };
}
