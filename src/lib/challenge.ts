/**
 * "Challenge a friend": the challenger's result travels inside the link's #fragment.
 * A fragment is never sent to our server (or Vercel logs), and nothing identifies a person:
 * just score, question count, time and which questions were right.
 *
 * Format: #challenge=1.<score>.<total>.<secs>.<right-bits base36 chunks joined by "-">
 */
export interface Challenge {
  score: number;
  total: number;
  secs: number;
  /** right[i] = the challenger got question i right. */
  right: boolean[];
}

const KEY = "challenge";

function bitsToStr(right: boolean[]): string {
  const chunks: string[] = [];
  for (let i = 0; i < right.length; i += 30) {
    let n = 0;
    right.slice(i, i + 30).forEach((r, j) => { if (r) n |= 1 << j; });
    chunks.push(n.toString(36));
  }
  return chunks.join("-");
}

function strToBits(s: string, total: number): boolean[] {
  const out: boolean[] = [];
  s.split("-").forEach((c) => {
    const n = parseInt(c, 36) || 0;
    for (let j = 0; j < 30 && out.length < total; j++) out.push(((n >> j) & 1) === 1);
  });
  while (out.length < total) out.push(false);
  return out;
}

export function encodeChallenge(c: Challenge): string {
  return `${KEY}=1.${c.score}.${c.total}.${Math.round(c.secs)}.${bitsToStr(c.right)}`;
}

/** Reads a challenge from location.hash; null if absent or malformed. */
export function readChallenge(hash: string, total: number): Challenge | null {
  const m = hash.replace(/^#/, "").match(new RegExp(`(?:^|&)${KEY}=1\\.(\\d+)\\.(\\d+)\\.(\\d+)\\.([0-9a-z-]+)`));
  if (!m) return null;
  const score = +m[1], t = +m[2], secs = +m[3];
  if (t !== total || score > total) return null;
  const right = strToBits(m[4], total);
  return { score: right.filter(Boolean).length === score ? score : Math.min(score, total), total, secs, right };
}

/** Full shareable URL: page + UTM tags + fragment. */
export function challengeUrl(path: string, c: Challenge, source: string): string {
  return `https://www.thepractiseground.in${path}?utm_source=${source}&utm_medium=social&utm_campaign=challenge#${encodeChallenge(c)}`;
}

export function fmtTime(secs: number): string {
  const m = Math.floor(secs / 60);
  return m ? `${m}m ${secs % 60}s` : `${secs}s`;
}
