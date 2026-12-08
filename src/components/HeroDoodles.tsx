import Mascot from "@/components/Mascot";

/**
 * Decorative doodles plus Mochi the mascot with a speech bubble.
 * Home hero by default; variant "hub" is the smaller set for quiz hub heroes.
 */
export default function HeroDoodles({ bubble = "Hi, I'm Mochi! Pick your grade — let's go! 🚀", variant = "home" }: { bubble?: string; variant?: "home" | "hub" }) {
  return (
    <div className={`tpg-doodles${variant === "hub" ? " tpg-doodles-hub" : ""}`} aria-hidden="true">
      {/* star */}
      <svg className="d d1" viewBox="0 0 24 24" width="38" height="38"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7.1L12 17.3 5.8 21l1.6-7.1L2 9.2l7.1-.6z" /></svg>
      {/* pencil */}
      <svg className="d d2" viewBox="0 0 24 24" width="40" height="40"><path d="M3 21l1.5-5L16 4.5a2.1 2.1 0 013 3L7.5 19 3 21z" /><path d="M14 6.5l3.5 3.5" /></svg>
      {/* atom */}
      <svg className="d d3" viewBox="0 0 24 24" width="44" height="44"><circle cx="12" cy="12" r="1.8" /><ellipse cx="12" cy="12" rx="10" ry="4" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" /></svg>
      {/* squiggle */}
      <svg className="d d4" viewBox="0 0 60 20" width="70" height="24"><path d="M2 10c6-8 10 8 16 0s10 8 16 0 10 8 16 0 6 4 8 2" /></svg>
      {/* plus / maths */}
      <svg className="d d5" viewBox="0 0 24 24" width="30" height="30"><path d="M12 4v16M4 12h16" /></svg>
      {/* book */}
      <svg className="d d6" viewBox="0 0 24 24" width="38" height="38"><path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z" /><path d="M4 19a2 2 0 012-2h13" /></svg>
      <div className="tpg-mochi-hero">
        <div className="tpg-bubble">{bubble}</div>
        <Mascot mood="wave" size={variant === "hub" ? 92 : 110} />
      </div>
    </div>
  );
}
