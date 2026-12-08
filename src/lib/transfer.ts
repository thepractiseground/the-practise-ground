/**
 * Move on-device progress between a browser and a home-screen app (iPhone/iPad
 * keep them in separate storage). Everything goes through the clipboard as a
 * code: nothing is sent to a server.
 */
const KEYS = ["tpg_progress_v1", "tpg_streak_v1", "tpg_review_v1", "tpg_review_stats_v1"] as const;
type Bundle = Partial<Record<(typeof KEYS)[number], unknown>>;

function toB64(bytes: Uint8Array): string {
  let s = "";
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromB64(b64: string): Uint8Array<ArrayBuffer> {
  const s = atob(b64);
  const out = new Uint8Array(new ArrayBuffer(s.length));
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

async function gzip(text: string): Promise<Uint8Array | null> {
  if (typeof CompressionStream === "undefined") return null;
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
async function gunzip(bytes: Uint8Array<ArrayBuffer>): Promise<string> {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
  return await new Response(stream).text();
}

export function hasProgress(): boolean {
  try {
    return KEYS.some((k) => {
      const v = localStorage.getItem(k);
      return v && v !== "{}" && v !== "[]";
    });
  } catch {
    return false;
  }
}

/** Build a code holding this device's progress and review queue. */
export async function exportCode(): Promise<string> {
  const bundle: Bundle = {};
  for (const k of KEYS) {
    const v = localStorage.getItem(k);
    if (v) bundle[k] = JSON.parse(v);
  }
  const json = JSON.stringify(bundle);
  const z = await gzip(json);
  if (z) return "TPG1:" + toB64(z);
  return "TPG0:" + toB64(new TextEncoder().encode(json));
}

type Entry = { best: number; last: number; attempts: number; ts: number };
type Item = { id: string; due: number; box: number; [k: string]: unknown };

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/** Merge a code into this device. Returns what was added, or throws on a bad code. */
export async function importCode(raw: string): Promise<{ quizzes: number; questions: number }> {
  const code = raw.replace(/\s+/g, "");
  let json: string;
  if (code.startsWith("TPG1:")) json = await gunzip(fromB64(code.slice(5)));
  else if (code.startsWith("TPG0:")) json = new TextDecoder().decode(fromB64(code.slice(5)));
  else throw new Error("not a TPG code");
  const b = JSON.parse(json) as Bundle;
  if (!isObj(b)) throw new Error("bad code");

  let quizzes = 0;
  let questions = 0;

  const inProg = b.tpg_progress_v1;
  if (isObj(inProg)) {
    const cur = JSON.parse(localStorage.getItem("tpg_progress_v1") || "{}") as Record<string, Entry>;
    for (const [path, e] of Object.entries(inProg as Record<string, Entry>)) {
      if (!isObj(e) || typeof e.best !== "number") continue;
      const c = cur[path];
      if (!c) quizzes++;
      cur[path] = c
        ? { best: Math.max(c.best, e.best), last: c.ts >= e.ts ? c.last : e.last, attempts: Math.max(c.attempts, e.attempts), ts: Math.max(c.ts, e.ts) }
        : e;
    }
    localStorage.setItem("tpg_progress_v1", JSON.stringify(cur));
  }

  const inQ = b.tpg_review_v1;
  if (isObj(inQ)) {
    const cur = JSON.parse(localStorage.getItem("tpg_review_v1") || "{}") as Record<string, Item>;
    for (const [id, it] of Object.entries(inQ as Record<string, Item>)) {
      if (!isObj(it) || typeof it.due !== "number" || typeof it.box !== "number") continue;
      if (!cur[id]) questions++;
      // Keep whichever copy is further along.
      if (!cur[id] || it.box > cur[id].box) cur[id] = it;
    }
    localStorage.setItem("tpg_review_v1", JSON.stringify(cur));
    window.dispatchEvent(new Event("tpg-review-change"));
  }

  const inStats = b.tpg_review_stats_v1 as { mastered?: number } | undefined;
  if (isObj(inStats) && typeof inStats.mastered === "number") {
    const cur = JSON.parse(localStorage.getItem("tpg_review_stats_v1") || '{"mastered":0}') as { mastered: number };
    localStorage.setItem("tpg_review_stats_v1", JSON.stringify({ mastered: Math.max(cur.mastered, inStats.mastered) }));
  }

  const inStreak = b.tpg_streak_v1 as { last?: string; count?: number } | undefined;
  if (isObj(inStreak) && typeof inStreak.last === "string") {
    const cur = JSON.parse(localStorage.getItem("tpg_streak_v1") || '{"last":"","count":0}') as { last: string; count: number };
    if (inStreak.last > cur.last || (inStreak.last === cur.last && (inStreak.count ?? 0) > cur.count)) {
      localStorage.setItem("tpg_streak_v1", JSON.stringify(inStreak));
    }
  }

  return { quizzes, questions };
}
