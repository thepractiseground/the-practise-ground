// Search engines show about 155 characters of a meta description; Bing flags
// anything over 160 as an error. fitDescription keeps descriptions inside that
// limit without cutting a word in half:
//   1. if main + suffix fits, use it as is;
//   2. otherwise drop whole trailing sentences from main until it fits,
//      as long as at least ~100 characters remain;
//   3. if even the first sentence is too long, cut at the last word boundary
//      and end with "…".
// The suffix (e.g. "25 free MCQs with answers.") is always kept.
export const META_DESCRIPTION_MAX = 155;

export function fitDescription(main: string, suffix = "", max = META_DESCRIPTION_MAX): string {
  const clean = (s: string) => s.replace(/\s+/g, " ").trim();
  const m = clean(main);
  const sfx = clean(suffix);
  const join = (a: string) => (sfx ? `${a} ${sfx}` : a);
  if (join(m).length <= max) return join(m);

  const budget = max - (sfx ? sfx.length + 1 : 0);
  const sentences = m.split(/(?<=[.!?])\s+(?=[A-Z0-9"'‘“(])/);
  let out = "";
  for (const s of sentences) {
    const next = out ? `${out} ${s}` : s;
    if (next.length > budget) break;
    out = next;
  }
  // Dropping sentences can leave a stub ("Struggling with word problems?");
  // below 100 characters, a word-boundary cut of the full text says more.
  if (out.length < Math.min(100, budget - 20)) out = "";
  if (!out) {
    const cut = m.slice(0, Math.max(0, budget - 1));
    const lastSpace = cut.lastIndexOf(" ");
    out = `${(lastSpace > 40 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:—–-]+$/, "")}…`;
  }
  return join(out);
}
